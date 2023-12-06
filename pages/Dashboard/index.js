import { useTranslation } from "react-i18next";
import MainLayout from "../../components/MainLayout";
import ContentHeader from "../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import DashboardServicesTab from "../../components/DashboardServicesTab";
import CamelCancellationsGraph from "../../components/CamelCancellationsGraph";
import AppointmentTab from "../../components/AppointmentTab";
import { Col, Row, Select } from "antd";
import CardRenewalRequests from "../../components/CardRenewalRequests";
import BannedCamelRegistered from "../../components/Dashboard/BannedCamelRegistered";
import BannedParticipantRegistered from "../../components/Dashboard/BannedParticipantRegistered";
import DashboardCounts from "../../components/Dashboard/DashboardCounts";
import Inputs from "../../components/Inputs";
import { useDispatch } from "react-redux";
import { getDashBoardCount } from "../../store/slices/dashboardSlice";
import { useEffect } from "react";

export default function Home() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDashBoardCount({ duration: 1 }));
  }, [dispatch]);

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:dashboard_content_header_title")}
        subTitle={t("common:dashboard_content_header_sub_title")}
        buttonSectionChildren={
          <Inputs.Select
            customWidth="150px"
            defaultValue={1}
            onChange={(value) => {
              dispatch(getDashBoardCount({ duration: value }));
            }}
          >
            <Select.Option value={1}>Today</Select.Option>
            <Select.Option value={7}>7 Days</Select.Option>
            <Select.Option value={30}>1 Month</Select.Option>
            <Select.Option value={90}>3 Months</Select.Option>
            <Select.Option value={180}>6 Months</Select.Option>
            <Select.Option value={365}>1 Year</Select.Option>
          </Inputs.Select>
        }
      />
      {/* <DashboardServicesTab />
      <Row gutter={[16, 8]}>
        <Col xs={24} sm={24} md={24} lg={24} xl={14} xxl={16}>
          <CamelCancellationsGraph />
        </Col>
        <Col xs={24} sm={24} md={24} lg={24} xl={10} xxl={8}>
          <AppointmentTab />
        </Col>
      </Row>
      <CardRenewalRequests /> */}
      <DashboardCounts placeToShow="top" />
      <Row gutter={[16, 8]}>
        <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
          <BannedCamelRegistered />
        </Col>
        <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
          <BannedParticipantRegistered />
        </Col>
      </Row>
      <DashboardCounts placeToShow="bottom" />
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
