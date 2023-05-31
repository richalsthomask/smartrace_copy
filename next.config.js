/** @type {import('next').NextConfig} */
const { i18n } = require("./next-i18next.config");

const nextConfig = {
  i18n,
  reactStrictMode: true,
  experimental: {
    forceSwcTransforms: true,
  },
  compiler: {
    styledComponents: true,
  },
  images: {
    disableStaticImages: false,
    domains: ["www.dubaicrc.ae", "localhost"],
  },
};

module.exports = nextConfig;
