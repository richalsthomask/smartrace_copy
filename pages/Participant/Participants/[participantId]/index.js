import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { getParticipantsDetailById } from "../../../../store/slices/participantSlice";
import {
  getCountryList,
  getLocaionType,
  getParticipantStatus,
  getParticipantType,
} from "../../../../store/slices/commonSlice";
import ParticipantForm from "../../../../components/Participant/Participants/ParticipantForm";
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import { useTranslation } from "react-i18next";
import { Card } from "antd";
import Link from "next/link";

function ParticipantDetails() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (router?.isReady) {
      dispatch(
        getParticipantsDetailById({
          participantId: router?.query?.participantId,
        })
      );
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
            title: t("common:bread_crumb_title_search_participants_edit", {
              participantId: router?.query?.participantId,
            }),
          },
        ]}
      />
      <Card>
        <ParticipantForm />
      </Card>
    </MainLayout>
  );
}

export default ParticipantDetails;

export async function getStaticPaths() {
  return {
    paths: [
      { params: { participantId: "participantId" }, locale: "en" },
      { params: { participantId: "participantId" }, locale: "ar" },
    ],
    fallback: true,
  };
}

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
