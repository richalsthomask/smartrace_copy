"use client";

import "./globals.css";
import React from "react";
import * as _ from "lodash";
import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import { DEFAULT_EN_TITLE } from "../lib/constants";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const sitePath = pathname?.substring(pathname?.lastIndexOf("/") + 1);
  const title = sitePath
    ? _.startCase(_.toLower(sitePath.replace(/-/g, " ")))
    : DEFAULT_EN_TITLE;

  return (
    <html lang="en">
      <title>{title + " | Duabi Camel Racing Club"}</title>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
