import React from "react";
import * as _ from "lodash";
import Head from "next/head";
import { ConfigProvider } from "antd";
import { useRouter } from "next/router";
import en_US from "antd/lib/locale/en_US";
import ar_EG from "antd/lib/locale/ar_EG";
import { DEFAULT_EN_TITLE } from "../../lib/constants";

function App({ component }: { component: React.ReactNode }) {
  const router = useRouter();

  const sitePath = router.asPath.substring(router.asPath.lastIndexOf("/") + 1);
  const title = sitePath
    ? _.startCase(_.toLower(sitePath.replace(/-/g, " ")))
    : DEFAULT_EN_TITLE;

  return (
    <ConfigProvider
      locale={router.locale === "en" ? en_US : ar_EG}
      direction={router.locale === "en" ? "ltr" : "rtl"}
    >
      <Head>
        <title>{title + " | Dubai Camel Racing Club"}</title>
      </Head>
      {component}
    </ConfigProvider>
  );
}

export default App;
