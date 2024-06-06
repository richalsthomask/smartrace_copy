import React from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import TahjeenHoldResultContent from "../../../components/ResultManagement/TahjeenHoldResults";
function TahjeenHoldResults() {
  const { t } = useTranslation();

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
            title: t("common:bread_crumb_title_TahjeenHoldResults"),
          },
        ]}
        buttonSectionChildren={false}
      />
      <TahjeenHoldResultContent />
    </MainLayout>
  );
}

export default TahjeenHoldResults;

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
