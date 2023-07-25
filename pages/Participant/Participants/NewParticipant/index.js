import React, { useEffect } from "react";
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import { Card } from "antd";
import Link from "next/link";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useDispatch } from "react-redux";
import { useRouter } from "next/router";
import {
  getCountryList,
  getLocaionType,
  getParticipantStatus,
  getParticipantType,
} from "../../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import ParticipantForm from "../../../../components/Participant/Participants/ParticipantForm";

function AddNewParticipant() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (router?.isReady) {
      dispatch(getCountryList({}));
      dispatch(getLocaionType({}));
      dispatch(getParticipantType({}));
      dispatch(getParticipantStatus({}));
    }
  }, [dispatch, router]);

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:participants_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_participants"),
          },
          {
            title: (
              <Link href="/Participant/Participants/" locale={router?.locale}>
                {t("common:bread_crumb_title_search_participants")}
              </Link>
            ),
          },
          {
            title: t("common:bread_crumb_title_search_participants_add"),
          },
        ]}
      />
      <Card>
        <ParticipantForm />
      </Card>
    </MainLayout>
  );
}

export default AddNewParticipant;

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
