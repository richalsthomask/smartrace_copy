import { Button, Result, Skeleton } from "antd";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { logError } from "../../store/slices/errorLogSlice";
import useLoggedInUserDetails from "../../hooks/useLoggedInUserDetails";

function ErrorPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { adminDetails } = useLoggedInUserDetails();

  const { message, errorLogSubmitting } = useSelector(
    (state) => state.errorLog
  );

  useEffect(() => {
    if (router.isReady) {
      if (router.query.ErrorCode === "SERVER_ERROR") {
        dispatch(
          logError({
            message: "Server unavailable",
            userName: adminDetails?.FirstName + " " + adminDetails?.LastName,
          })
        );
      } else {
        dispatch(
          logError({
            message: router.query.ErrorCode,
            userName: adminDetails?.FirstName + " " + adminDetails?.LastName,
          })
        );
      }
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
            src={require("../../assets/images/error_bg.jpg")}
            width={500}
            height={500}
            alt="Error - Page"
          />
        }
        // title={t("common:error_page_404_title")}
        subTitle={
          <div>
            <p>{t("common:error_page_sub_title")}</p>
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

export default ErrorPage;

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
