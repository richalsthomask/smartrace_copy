import { useRouter } from "next/router";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import Buttons from "../../../components/Buttons";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import EventsManagementContent from "../../../components/Events/EventsManagement";

function EventsManagement() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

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
            title: t("common:bread_crumb_title_event"),
          },
        ]}
        buttonSectionChildren={false}
      />
      <EventsManagementContent />
    </MainLayout>
  );
}

export default EventsManagement;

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
