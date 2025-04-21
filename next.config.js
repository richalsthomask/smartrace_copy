/** @type {import('next').NextConfig} */
const { i18n } = require("./next-i18next.config");

const nextConfig = {
  // output: "export",
  i18n,
  reactStrictMode: true,
  experimental: {
    forceSwcTransforms: false,
  },
  compiler: {
    styledComponents: true,
  },
  images: {
    disableStaticImages: false,
    domains: ["www.dubaicrc.ae", "localhost"],
  },
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
  },
};

module.exports = nextConfig;
