const path = require("path");

module.exports = {
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
  },
  fallbackLng: {
    default: ["en"],
  },
  localePath: path.resolve("./public/locales"),
  reloadOnPrerender: true,
  react: { useSuspense: false },
};
