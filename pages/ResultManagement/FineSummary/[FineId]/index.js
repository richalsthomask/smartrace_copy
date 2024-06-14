import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import FineSummaryDetailsContent from "../../../../components/ResultManagement/FineManagement/FineSummaryDetailsContent";
import { getFineDetailById } from "../../../../store/slices/fineSlice";
import Link from "next/link";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Buttons from "../../../../components/Buttons";

function FineSummaryDetails() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [fetchDataNow, setFetchDataNow] = useState(false);

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  useEffect(() => {
    if (router.isReady && fetchDataNow) {
      dispatch(getFineDetailById({ fineId: router?.query?.FineId }));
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
                href="/ResultManagement/FineSummary/"
                locale={router?.locale}>
                {t("common:bread_crumb_title_fine_management")}
              </Link>
            ),
          },
          {
            title: t("common:bread_crumb_title_edit_fine"),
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
      <FineSummaryDetailsContent />
    </MainLayout>
  );
}

export default FineSummaryDetails;

export async function getStaticPaths() {
  return {
    paths: [
      { params: { FineId: "FineId" }, locale: "en" },
      { params: { FineId: "FineId" }, locale: "ar" },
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
