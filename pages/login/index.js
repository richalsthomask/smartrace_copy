import React from "react";
import LoginSection from "../../components/LoginSection";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

function LoginPage() {
  return <LoginSection />;
}

export default LoginPage;

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, [
        "common",
        "validation",
        "form",
      ])),
      // Will be passed to the page component as props
    },
  };
}
