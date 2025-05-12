import React from "react";
import * as _ from "lodash";
import Head from "next/head";
import { ConfigProvider } from "antd";
import { useRouter } from "next/router";
import en_US from "antd/lib/locale/en_US";
import ar_EG from "antd/lib/locale/ar_EG";
import { ThemeProvider } from "styled-components";
import { DEFAULT_EN_TITLE, colors } from "../../lib/constants";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SessionTimeout from "../SessionTimeout";
import NextNProgress from "nextjs-progressbar";

function App({ component }: { component: React.ReactNode }) {
  const router = useRouter();

  const pageTitle = DEFAULT_EN_TITLE; // Your default page title
  // Get the URL path without the query string
  const urlWithoutParams = router.asPath.split("?")[0];
  // Extract the last segment of the URL path
  const lastSegment = urlWithoutParams.substring(
    urlWithoutParams.lastIndexOf("/") + 1
  );
  // Convert the last segment to title case
  const title = lastSegment
    ? _.startCase(_.toLower(lastSegment.replace(/-/g, " ")))
    : pageTitle;

  return (
    <ThemeProvider
      theme={{ colors: colors, dir: router.locale === "ar" ? "rtl" : "ltr" }}
    >
      <ConfigProvider
        locale={router.locale === "en" ? en_US : ar_EG}
        direction={router.locale === "en" ? "ltr" : "rtl"}
      >
        <ToastContainer
          style={{
            backgroundColor: "#00FF00 !important",
            color: "white !important",
            fontWeight: "bold",
          }}
        />
        <SessionTimeout timeoutInMinutes={15} redirectPath="/login">
          <Head>
            <title>{title + " | Dubai Camel Racing Club"}</title>
            <link rel="icon" href="/logos_apache-camel.png" />
          </Head>
          {/* <NextNProgress color="#FAC02C" /> */}
          {component}
        </SessionTimeout>
      </ConfigProvider>
    </ThemeProvider>
  );
}

export default App;
