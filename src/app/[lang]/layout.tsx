"use client";

// import "./globals.css";
import React, { useEffect } from "react";
import * as _ from "lodash";
import { Layout } from "antd";
import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import { DEFAULT_AR_TITLE, DEFAULT_EN_TITLE } from "../../lib/constants";
import { Locale, i18n } from "../../../i18n-config";
import SideMenuLayout from "@/components/SideMenuLayout";
import useLoggedInUserDetails from "@/hooks/useLoggedInUserDetails";
import TopMenuLayout from "@/components/TopMenuLayout";

const inter = Inter({ subsets: ["latin"] });

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  const pathname = usePathname();

  const { menuLayout } = useLoggedInUserDetails();

  useEffect(() => {
    localStorage.setItem("smart_race_web_menu_layout", "side_menu");
    return () => {};
  }, []);

  const sitePath = pathname?.substring(pathname?.lastIndexOf("/") + 1);
  const title =
    sitePath && _.toLower(sitePath) !== "en" && _.toLower(sitePath) !== "ar"
      ? _.startCase(_.toLower(sitePath.replace(/-/g, " ")))
      : params.lang === "en"
      ? DEFAULT_EN_TITLE
      : DEFAULT_AR_TITLE;

  console.log("menuLayout", menuLayout);
  return (
    <html lang={params.lang}>
      <title>{title + " | Duabi Camel Racing Club"}</title>
      <body className={inter.className}>
        <Layout style={{ minHeight: "100vh" }}>
          {menuLayout === "side_menu" ? (
            <SideMenuLayout children={children} />
          ) : (
            <TopMenuLayout children={children} />
          )}
        </Layout>
      </body>
    </html>
  );
}
