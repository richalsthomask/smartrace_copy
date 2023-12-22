import { useTranslation } from "react-i18next";
import MainLayout from "../../components/MainLayout";
import ContentHeader from "../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import AppointmentTab from "../../components/AppointmentTab";
import CardRenewalRequests from "../../components/CardRenewalRequests";
import DashboardServicesTab from "../../components/DashboardServicesTab";
import CamelCancellationsGraph from "../../components/CamelCancellationsGraph";
import { Col, Row, Select } from "antd";
import BannedCamelRegistered from "../../components/Dashboard/BannedCamelRegistered";
import BannedParticipantRegistered from "../../components/Dashboard/BannedParticipantRegistered";
import DashboardCounts from "../../components/Dashboard/DashboardCounts";
import Inputs from "../../components/Inputs";
import { useDispatch } from "react-redux";
import {
  getCamelBanList,
  getDashBoardCount,
  getParticipantBanList,
} from "../../store/slices/dashboardSlice";
import { useEffect } from "react";
import DashboardContent from "../../components/Dashboard";

export default function Home() {
  return (
    <MainLayout>
      <DashboardContent />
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
