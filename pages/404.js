import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { logError } from "../store/slices/errorLogSlice";
import { Button, Result, Skeleton } from "antd";
import Image from "next/image";
import Link from "next/link";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import useLoggedInUserDetails from "../hooks/useLoggedInUserDetails";

function Custom404Page() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { adminDetails } = useLoggedInUserDetails();

  const { message, errorLogSubmitting } = useSelector(
    (state) => state.errorLog
  );

  useEffect(() => {
    if (router.isReady) {
      dispatch(
        logError({
          userName: adminDetails?.FirstName + " " + adminDetails?.LastName,
          message: `The requested page "${router.pathname}" is not found.`,
        })
      );
    }
  }, [dispatch, router]);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
      }}>
      <Result
        icon={
          <Image
            src={require("../assets/images/404_bg.jpg")}
            width={500}
            height={500}
            alt="404 - Page Not Found"
          />
        }
        // title={t("common:error_page_404_title")}
        subTitle={
          <div>
            <p>{t("common:error_page_404_sub_title")}</p>
            {errorLogSubmitting ? (
              <Skeleton.Button active block />
            ) : (
              <p>{t("common:error_page_reference_number", { ref: message })}</p>
            )}
          </div>
        }
        extra={
          <Link href="/login">
            <Button type="link">{t("common:button_text_back_home")}</Button>
          </Link>
        }
      />
    </div>
  );
}

export default Custom404Page;

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
