import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React, { useEffect, useState } from "react";
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { getPreTestDetailById } from "../../../../store/slices/preTestResultSlice";
import PreTestDetailsContent from "../../../../components/ResultManagement/PreTestResults/PreTestDetailsContent";
import Buttons from "../../../../components/Buttons";
function PreTestResultDetails() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [fetchDataNow, setFetchDataNow] = useState(false);

  const { labTestDetails } = useSelector((state) => state.labResult);

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  useEffect(() => {
    if (router.isReady && fetchDataNow) {
      dispatch(
        getPreTestDetailById({ preTestId: router?.query?.PreTestResultId })
      );
    }
  }, [dispatch, router, fetchDataNow]);

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:result_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_result_management"),
          },
          {
            title: (
              <Link
                href="/ResultManagement/PreTestResults/"
                locale={router?.locale}>
                {t("common:bread_crumb_title_pre_test_results")}
              </Link>
            ),
          },
          {
            title: t("common:bread_crumb_title_edit_pre_test_result"),
          },
        ]}
        buttonSectionChildren={
          <Buttons.Button
            filled={false}
            onClick={() => {
              router.back();
            }}>
            {t("common:button_text_back")}
          </Buttons.Button>
        }
      />
      <PreTestDetailsContent />
    </MainLayout>
  );
}

export default PreTestResultDetails;

export async function getStaticPaths() {
  return {
    paths: [
      { params: { PreTestResultId: "PreTestResultId" }, locale: "en" },
      { params: { PreTestResultId: "PreTestResultId" }, locale: "ar" },
    ],
    fallback: true,
  };
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, [
        "common",
        "form",
        "validation",
      ])),
      // Will be passed to the page component as props
    },
  };
}
