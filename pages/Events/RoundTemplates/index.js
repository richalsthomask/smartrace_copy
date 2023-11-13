import React from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import RoundTemplatesContent from "../../../components/Events/RoundTemplates";

function RoundTemplates() {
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
            title: t("common:bread_crumb_title_round_templates"),
          },
        ]}
        buttonSectionChildren={false}
      />
      <RoundTemplatesContent />
    </MainLayout>
  );
}

export default RoundTemplates;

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
