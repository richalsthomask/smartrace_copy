import { message } from "antd";
import axios from "axios";
import Router from "next/router";
import { toast } from "react-toastify";

let accessToken: string | null = null;

let adminDetails: any;
if (typeof window !== "undefined") {
  try {
    adminDetails = window.sessionStorage.getItem("smart_race_admin_details");
    if (typeof adminDetails === "string") {
      adminDetails = JSON.parse(adminDetails);
    }
  } catch (e) {
    adminDetails = null;
  }
}

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL}`
    : "http://apptestdcrc.ae/uat.webapi/api/",
  headers: {
    "Content-Type": "application/json",
    version: "1.0",
    culture: "en-GB",
    token: "",
    clientId: "107",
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
        autoClose: false,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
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
    if (
      (error?.response?.status === 401 ||
        error?.response?.status === 403 ||
        error?.response?.data?.message?.ExceptionMessage?.includes(
          "Token Expired"
        )) &&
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
      try {
        const response = await axiosInstance.post("EventLog/logError", {
          message: JSON.stringify(error),
          userName: adminDetails?.UserName,
        });
      } catch (newError) {
        console.error("Unauthorization Error calling another API:", newError);
      }
      toast.error("Authentication Failed! Redirecting to sign in page.", {
        position: "top-right",
        autoClose: false,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });

      return Promise.reject(error?.response?.data);
    } else if (error?.code === "ERR_NETWORK") {
      setTimeout(() => {
        Router.push({
          pathname: "/error",
          query: {
            ErrorCode: JSON.stringify(error),
          },
        });
      }, 5000);
      toast.error(error?.response?.data?.Message, {
        position: "top-right",
        autoClose: false,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } else if (error?.response?.status === 422 && error?.response?.data) {
      try {
        const response = await axiosInstance.post("EventLog/logError", {
          message: JSON.stringify(error),
          userName: adminDetails?.UserName,
        });
      } catch (newError) {
        console.error("Error calling another API:", newError);
      }
      return Promise.reject(error?.response?.data);
    } else if (error?.response?.status === 500) {
      setTimeout(() => {
        Router.push({
          pathname: "/500",
          query: {
            ErrorCode: JSON.stringify(error),
          },
        });
      }, 5000);
      toast.error(error?.response?.data?.Message, {
        position: "top-right",
        autoClose: false,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      return Promise.reject(error?.response?.data);
    } else if (error?.response?.status === 400) {
      // Call another API in this block
      try {
        const response = await axiosInstance.post("EventLog/logError", {
          message: JSON.stringify(error),
          userName: adminDetails?.UserName,
        });
      } catch (newError) {
        console.error("Error calling another API:", newError);
      }
      toast.error(error?.response?.data?.Message, {
        position: "top-right",
        autoClose: false,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      return Promise.reject(error?.response?.data);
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
