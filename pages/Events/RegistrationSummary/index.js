import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import RegistrationSummaryContent from "../../../components/Events/RegistrationSummary";
import Buttons from "../../../components/Buttons";

function RegistrationSummary() {
  const { t } = useTranslation();

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:race_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_race_management"),
          },
          {
            title: t("common:bread_crumb_title_registration_summary"),
          },
        ]}
        buttonSectionChildren={false}
      />
      <RegistrationSummaryContent />
    </MainLayout>
  );
}

export default RegistrationSummary;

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
