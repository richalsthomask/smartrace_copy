import { useTranslation } from "react-i18next";
import MainLayout from "../../components/MainLayout";
import ContentHeader from "../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import DashboardServicesTab from "../../components/DashboardServicesTab";
import CamelCancellationsGraph from "../../components/CamelCancellationsGraph";
import AppointmentTab from "../../components/AppointmentTab";
import { Col, Row } from "antd";
import CardRenewalRequests from "../../components/CardRenewalRequests";

export default function Home() {
  const { t } = useTranslation();

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:dashboard_content_header_title")}
        subTitle={t("common:dashboard_content_header_sub_title")}
      />
      <DashboardServicesTab />
      <Row gutter={[16, 8]}>
        <Col xs={24} sm={24} md={24} lg={24} xl={14} xxl={16}>
          <CamelCancellationsGraph />
        </Col>
        <Col xs={24} sm={24} md={24} lg={24} xl={10} xxl={8}>
          <AppointmentTab />
        </Col>
      </Row>
      <CardRenewalRequests />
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
