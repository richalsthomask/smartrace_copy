import React, { useEffect, useState } from "react";
import "../styles/globals.css";
import App from "../components/App";
import rootReducer from "../store/slices";
import { appWithTranslation } from "next-i18next";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import RouteGuard from "../components/RouteGuard";
import ErrorBoundary from "../components/ErrorBoundary";
import { useRouter } from "next/router";
import PageLoader from "../components/PageLoader";

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  const store = configureStore({
    reducer: rootReducer,
  });

  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const handleRouteChangeStart = () => {
  //     setLoading(true);
  //   };

  //   const handleRouteChangeComplete = () => {
  //     setLoading(false);
  //   };

  //   handleRouteChangeComplete();

  //   router.events.on("routeChangeStart", handleRouteChangeStart);
  //   router.events.on("routeChangeComplete", handleRouteChangeComplete);
  //   router.events.on("routeChangeError", handleRouteChangeComplete);

  //   return () => {
  //     router.events.off("routeChangeStart", handleRouteChangeStart);
  //     router.events.off("routeChangeComplete", handleRouteChangeComplete);
  //     router.events.off("routeChangeError", handleRouteChangeComplete);
  //   };
  // }, [router]);

  return (
    <App
      component={
        <RouteGuard>
          <Provider store={store}>
            <ErrorBoundary>
               <Component {...pageProps} />
            </ErrorBoundary>
          </Provider>
        </RouteGuard>
      }
    />
  );
}

export default appWithTranslation(MyApp);
