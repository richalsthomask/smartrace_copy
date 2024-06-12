import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logError } from "../../store/slices/errorLogSlice";
import { Button, Result, Skeleton, message } from "antd";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import _ from "lodash";
import useLoggedInUserDetails from "../../hooks/useLoggedInUserDetails";

const ErrorBoundary = ({ children }: { children: any }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { adminDetails } = useLoggedInUserDetails();

  const [hasError, setHasError] = useState(false);

  const { message, errorLogSubmitting } = useSelector(
    (state: any) => state.errorLog
  );

  useEffect(() => {
    const handleError = (error: any) => {
      setHasError(true);
      console.error("ErrorBoundary caught an error", error);
      console.error("ErrorBoundary caught an error", error?.message);
      dispatch(
        logError({
          userName: adminDetails?.FirstName + " " + adminDetails?.LastName,
          message: error
            ? JSON.stringify(error?.message)
            : "Unhandled Runtime Error",
        }) as any
      );
    };
    // Add global error event listener
    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleError);

    return () => {
      // Cleanup global error event listener on unmount
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleError);
    };
  }, []);

  if (hasError) {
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
              src={require("../../assets/images/compile_error.jpg")}
              width={500}
              height={500}
              alt="Compile Error - Compile Error"
            />
          }
          // title={t("common:error_page_404_title")}
          subTitle={
            <div>
              <p>{t("common:error_page_compile_error_sub_title")}</p>
              {errorLogSubmitting ? (
                <Skeleton.Button active block />
              ) : (
                <p>
                  {t("common:error_page_reference_number", { ref: message })}
                </p>
              )}
            </div>
          }
          extra={
            <Button onClick={() => setHasError(false)} type="primary">
              {t("common:button_text_please_try_again")}
            </Button>
          }
        />
      </div>
    );
  }

  return children;
};

export default ErrorBoundary;
