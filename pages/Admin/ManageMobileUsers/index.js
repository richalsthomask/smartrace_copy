import React from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import ManageMobileUsersContent from "../../../components/Admin/ManageMobileUsers";

function ManageMobileUsers() {
  const { t } = useTranslation();
  return (
    <MainLayout>
      <ContentHeader
        title={t("common:manage_users_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_administrator"),
          },
          {
            title: t("common:bread_crumb_title_manage_mobile_users"),
          },
        ]}
      />
      <ManageMobileUsersContent />
    </MainLayout>
  );
}

export default ManageMobileUsers;

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
      // Will be passed to the page component as props
    },
  };
}
