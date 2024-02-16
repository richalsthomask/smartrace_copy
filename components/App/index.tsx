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

  const sitePath = router.asPath.substring(router.asPath.lastIndexOf("/") + 1);
  const title = sitePath
    ? _.startCase(_.toLower(sitePath.replace(/-/g, " ")))
    : DEFAULT_EN_TITLE;

  return (
    <ThemeProvider
      theme={{ colors: colors, dir: router.locale === "ar" ? "rtl" : "ltr" }}
    >
      <ConfigProvider
        locale={router.locale === "en" ? en_US : ar_EG}
        direction={router.locale === "en" ? "ltr" : "rtl"}
      >
        <ToastContainer />
        <SessionTimeout timeoutInMinutes={15} redirectPath="/login">
          <Head>
            <title>{title + " | Dubai Camel Racing Club"}</title>
          </Head>
          <NextNProgress color="#FAC02C" />
          {component}
        </SessionTimeout>
      </ConfigProvider>
    </ThemeProvider>
  );
}

export default App;
