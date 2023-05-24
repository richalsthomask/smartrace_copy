import { useTranslation } from "react-i18next";
import ContentHeader from "../components/ContentHeader";
import MainLayout from "../components/MainLayout";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Buttons from "../components/Buttons";

export default function Home() {
  const { t } = useTranslation();
  return (
    <MainLayout>
      <ContentHeader
        title={t("common:dashboard_content_header_title")}
        subTitle={t("common:dashboard_content_header_sub_title")}
      />
      <Buttons.Add>New Users</Buttons.Add>
      <Buttons.Download>Download</Buttons.Download>
      <Buttons.Customize>Costumize Coloumns</Buttons.Customize>
      <Buttons.Button>Costumize Coloumns</Buttons.Button>
      <Buttons.Button filled={false}>Costumize Coloumns</Buttons.Button>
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
