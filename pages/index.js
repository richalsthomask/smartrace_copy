import { useTranslation } from "react-i18next";
import MainLayout from "../components/MainLayout";
import ContentHeader from "../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import DashboardServicesTab from "../components/DashboardServicesTab";

export default function Home() {
  const { t } = useTranslation();

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:dashboard_content_header_title")}
        subTitle={t("common:dashboard_content_header_sub_title")}
      />

      <DashboardServicesTab />
    </MainLayout>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
      // Will be passed to the page component as props
    },
  };
}
