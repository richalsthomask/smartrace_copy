import React, { useEffect } from "react";
import { useRouter } from "next/router";
import LoginSection from "../../components/LoginSection";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    if (router?.isReady) {
      if (router?.query?.returnUrl === "/") {
        router.replace("login");
      }
    }
  }, [router]);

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
