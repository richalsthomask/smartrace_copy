import React from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import RaceRegistrationContent from "../../../components/Events/RaceRegistration";

function RaceRegistration() {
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
            title: t("common:bread_crumb_title_new_registration"),
          },
        ]}
        buttonSectionChildren={false}
      />
      <RaceRegistrationContent />
    </MainLayout>
  );
}

export default RaceRegistration;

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
