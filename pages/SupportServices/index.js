import React from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../components/MainLayout";
import ServicesTabList from "../../components/Services";
import ContentHeader from "../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

function TransferRequest() {
  const { t } = useTranslation();
  return (
    <MainLayout>
      <ContentHeader
        title={t("common:services_content_header_title")}
        subTitle={t("common:services_content_header_sub_title")}
      />
      <ServicesTabList />
    </MainLayout>
  );
}

export default TransferRequest;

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
