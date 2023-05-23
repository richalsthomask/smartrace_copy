/* eslint-disable no-underscore-dangle */
/* eslint-disable prefer-const */
/* eslint-disable consistent-return */
import React from "react";
import Axios from "axios";
import { useRouter } from "next/router";
// import { isPast, parse } from "date-fns";
import { createContext } from "react";
// import useRefreshToken from "../hooks/useRefreshToken";
// import { baseURL } from "../react-query/constants";
// import { queryKeys } from "../react-query/keys";
// import { logoutUser } from "../utils";

// export const AxiosContext = createContext();

export function useAxios() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { locale } = useRouter();
  // const locale = "en";
  // const refresh = useRefreshToken();
  let accessToken: string | null = null;

  const expiryDate =
    typeof window !== "undefined" &&
    window.localStorage.getItem("tokenExpiryDate");

  // const isTokenExpired = isPast(
  //   parse(expiryDate, "yyyy/MM/dd HH:mm:ss", new Date())
  // );

  if (typeof window !== "undefined") {
    // Read token for anywhere, in this case directly from localStorage
    accessToken = window.localStorage.getItem("11d_access_token");
  }

  const axiosInstance = Axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_URL}`,
    headers: {
      "Content-Type": "application/json",
      "Accept-Language": locale,
    },
  });

  axiosInstance.interceptors.request.use(
    async (config) => {
      if (typeof window !== "undefined") {
        accessToken = window.localStorage.getItem("11d_access_token");
      }

      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      let config = error?.config;

      if (error.response.status === 401 && !config._retry) {
        // if (isTokenExpired) {
        //   await logoutUser();
        //   return Promise.reject(error);
        // }

        config._retry = true;
        // try {
        //   const newAccessToken = await refresh();

        //   if (newAccessToken) {
        //     config.headers.Authorization = `Bearer ${newAccessToken}`;
        //   }

        //   return axiosInstance(config);
        // } catch (_error) {
        //   if (_error.response && _error.response.data) {
        //     return Promise.reject(_error.response.data);
        //   }
        //   return Promise.reject(_error);
        // }
      }
      if (error.response.status === 403 && error.response.data) {
        return Promise.reject(error.response.data);
      }

      return Promise.reject(error);
    }
  );

  return axiosInstance;
}

// export default function AxiosProvider({ children }) {
//     const { locale } = useRouter();

//     const refresh = useRefreshToken();

//     let accessToken = null;
//     let refreshToken = null;

//     if (typeof window !== 'undefined') {
//         // Read token for anywhere, in this case directly from localStorage
//         accessToken = window.localStorage.getItem(queryKeys?.accessToken);
//         refreshToken = window.localStorage.getItem(queryKeys?.refreshToken);
//     }

//     const axios = useMemo(() => {
//         const axiosInstance = Axios.create({
//             baseURL: `${baseURL}`,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Accept-Language': locale,
//             },
//         });

//         // useEffect(() => {
//         //     const requestIntercept = axiosInstance.interceptors.request.use(
//         //         async (config) => {
//         //             if (typeof window !== 'undefined') {
//         //                 accessToken = window.localStorage.getItem(
//         //                     queryKeys?.accessToken
//         //                 );
//         //             }

//         //             if (accessToken) {
//         //                 config.headers.Authorization = `Bearer ${accessToken}`;
//         //             }

//         //             return config;
//         //         },
//         //         (error) => Promise.reject(error)
//         //     );

//         //     const responseIntercept = axiosInstance.interceptors.response.use(
//         //         (response) => response,
//         //         async (error) => {
//         //             let config = error?.config;

//         //             if (error?.response?.status === 401 && !config.sent) {
//         //                 config.sent = true;

//         //                 const newAccessToken = await refresh();

//         //                 if (newAccessToken) {
//         //                     config.headers.Authorization = `Bearer ${newAccessToken}`;
//         //                 }

//         //                 return axiosInstance(config);
//         //             }
//         //             return Promise.reject(error);
//         //         }
//         //     );

//         //     return () => {
//         //         axiosInstance.interceptors.request.eject(requestIntercept);
//         //         axiosInstance.interceptors.response.eject(responseIntercept);
//         //     };
//         // }, [refresh, accessToken]);

//         axiosInstance.interceptors.request.use(
//             async (config) => {
//                 if (typeof window !== 'undefined') {
//                     accessToken = window.localStorage.getItem(
//                         queryKeys?.accessToken
//                     );
//                 }

//                 if (accessToken) {
//                     config.headers.Authorization = `Bearer ${accessToken}`;
//                 }

//                 return config;
//             },
//             (error) => Promise.reject(error)
//         );

//         axiosInstance.interceptors.response.use(
//             (response) => response,
//             async (err) => {
//                 let config = err?.config;

//                 if (err.response) {
//                     // Access Token was expired
//                     if (err.response.status === 401 && !config._retry) {
//                         config._retry = true;
//                         try {
//                             const newAccessToken = await refresh();

//                             if (newAccessToken) {
//                                 config.headers.Authorization = `Bearer ${newAccessToken}`;
//                             }

//                             return axiosInstance(config);
//                         } catch (_error) {
//                             if (_error.response && _error.response.data) {
//                                 return Promise.reject(_error.response.data);
//                             }
//                             return Promise.reject(_error);
//                         }
//                     }
//                     if (err.response.status === 403 && err.response.data) {
//                         return Promise.reject(err.response.data);
//                     }
//                 }
//                 return Promise.reject(err);
//             }
//         );

//         return axiosInstance;
//     }, []);

//     return (
//         <AxiosContext.Provider value={{ axios }}>
//             {children}
//         </AxiosContext.Provider>
//     );
// }
//---------------------------------------------------------

// import Axios from "axios";
// import { useRouter } from "next/router";
// import { createContext, useContext, useMemo } from "react";

// export const AxiosContext = createContext();

// export default function AxiosProvider({ children }) {
//   const { locale } = useRouter();

//   const axios = useMemo(() => {
//     const axiosInstance = Axios.create({
//       baseURL: `${process.env.NEXT_PUBLIC_API_URL}`,
//       headers: {
//         "Content-Type": "application/json",
//         "Accept-Language": locale,
//       },
//     });

//     axiosInstance.interceptors.request.use((config) => {
//       let token = "";

//       if (typeof window !== "undefined") {
//         // Read token for anywhere, in this case directly from localStorage
//         token = window.localStorage.getItem("11d_access_token");
//       }

//       if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//       }

//       return config;
//     });

//     // Add a response interceptor
//     axiosInstance.interceptors.response.use(
//       function (response) {
//         // Any status code that lie within the range of 2xx cause this function to trigger
//         // Do something with response data
//         return response;
//       },
//       function (error) {
//         if (error?.code == "ERR_NETWORK") {
//           // alert("Internet Failure");
//         }
//         if (error?.response?.data?.message == "Unauthenticated.") {
//           window.localStorage.removeItem("11d_access_token");
//           window.location.href = "/user/login";
//         }
//         // Any status codes that falls outside the range of 2xx cause this function to trigger
//         // Do something with response error
//         return Promise.reject(error);
//       }
//     );

//     return axiosInstance;
//   }, []);

//   return (
//     <AxiosContext.Provider value={axios}>{children}</AxiosContext.Provider>
//   );
// }

// export function useAxios() {
//   return useContext(AxiosContext);
// }

// export function AxiosResponse() {
//   return useContext(AxiosContext);
// }
