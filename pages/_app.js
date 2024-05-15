import React from "react";
import "../styles/globals.css";
import App from "../components/App";
import rootReducer from "../store/slices";
import { appWithTranslation } from "next-i18next";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import RouteGuard from "../components/RouteGuard";
import ErrorBoundary from "../components/ErrorBoundary";

function MyApp({ Component, pageProps }) {
  const store = configureStore({
    reducer: rootReducer,
  });

  return (
    <App
      component={
        <Provider store={store}>
          <RouteGuard>
            <ErrorBoundary>
              <Component {...pageProps} />
            </ErrorBoundary>
          </RouteGuard>
        </Provider>
      }
    />
  );
}

export default appWithTranslation(MyApp);
