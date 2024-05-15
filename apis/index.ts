import axios from "axios";
import Router from "next/router";
import { toast } from "react-toastify";

let accessToken: string | null = null;

const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}`,
  headers: {
    "Content-Type": "application/json",
    version: "1.0",
    culture: "en-GB",
    token: "",
  },
});

let isAlreadyToastShownForUnauthorization = false;
let isAlreadyToastShownForNoInternet = false;

axiosInstance.interceptors.request.use(
  (request) => {
    if (!navigator.onLine && !isAlreadyToastShownForNoInternet) {
      isAlreadyToastShownForNoInternet = true;
      toast.warning("No active connection. Please check your internet.", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
    if (typeof window !== "undefined") {
      accessToken = window.sessionStorage.getItem(
        "smart_race_admin_access_token"
      );
      // accessToken = "35346dgfgdfgdrt64567rtgyyh";
    }
    if (accessToken) {
      request.headers.token = `${accessToken}`;
    }

    request.headers.culture = Router.locale === "ar" ? "ar-AE" : "en-GB";

    return request;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response?.use(
  (response) => {
    return response;
  },
  async (error) => {
    console.log(error);
    if (
      error?.response?.status === 401 &&
      !isAlreadyToastShownForUnauthorization
    ) {
      isAlreadyToastShownForUnauthorization = true;
      setTimeout(() => {
        if (typeof window !== "undefined") {
          sessionStorage.removeItem("smart_race_admin_access_token");
          sessionStorage.removeItem("smart_race_admin_roles");
          sessionStorage.removeItem("smart_race_admin_details");
          Router.replace("/login");
        }
      }, 5000);
      toast.error("Authentication Failed! Redirecting to sign in page.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });

      return Promise.reject(error?.response?.data);
    } else if (error?.code === "ERR_NETWORK") {
      Router.push({
        pathname: "/error",
        query: {
          ErrorCode: "ERR_NETWORK",
        },
      });
    } else if (error?.response?.status === 422 && error?.response?.data) {
      return Promise.reject(error?.response?.data);
    } else if (error?.response?.status === 500) {
      Router.push({
        pathname: "/500",
      });
    } else if (error?.response?.status === 400) {
      Router.push({
        pathname: "/400",
      });
    } else {
      Router.push({
        pathname: "/error",
        query: {
          ErrorCode: "SERVER_ERROR",
        },
      });
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
