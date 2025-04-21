import React, { useEffect, useState } from "react";
import "../styles/globals.css";
import App from "../components/App";
import rootReducer from "../store/slices";
import { appWithTranslation } from "next-i18next";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import RouteGuard from "../components/RouteGuard";
import ErrorBoundary from "../components/ErrorBoundary";
import Router, { useRouter } from "next/router";
import PageLoader from "../components/PageLoader";
import "devextreme/dist/css/dx.light.css";
import { setupDevExtreme } from "../lib/devextreme-config";
import Table from "../components/devExpressTable/Table";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

NProgress.configure({ showSpinner: false });

Router.events.on("routeChangeStart", () => {
  NProgress.start();
});

Router.events.on("routeChangeComplete", () => {
  NProgress.done();
});

Router.events.on("routeChangeError", () => {
  NProgress.done();
});

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [initialized, setInitialized] = useState(false);

  const store = configureStore({
    reducer: rootReducer,
  });

  useEffect(() => {
    // setupDevExtreme(router.locale);
    const userLocale = "ar"; // or from router/browser
    setupDevExtreme(userLocale);
    setInitialized(true); // Wait until DevExtreme is configured
  }, []);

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

  if (!initialized) return null; // or a loader

  return (
    <App
      component={
        <RouteGuard>
          <Provider store={store}>
            <ErrorBoundary>
              <Component {...pageProps} />
              <div style={{ color: "black" }}>
                <Table />
              </div>
            </ErrorBoundary>
          </Provider>
        </RouteGuard>
      }
    />
  );
}

export default appWithTranslation(MyApp);
