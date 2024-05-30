import React from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { resetParticipant } from "../../../store/slices/participantSlice";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import BannedParticipantsContent from "../../../components/Participant/BannedParticipants";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";
import { useRouter } from "next/router";

function BannedParticipants() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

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
            title: t("common:bread_crumb_title_banned_participants"),
          },
        ]}
        buttonSectionChildren={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Add
              onClick={() => {
                dispatch(formModalToggler(true));
                dispatch(resetParticipant());
              }}>
              {t("common:btn_text_new_participant_ban")}
            </Buttons.Add>
          ) : null
        }
      />
      <BannedParticipantsContent />
    </MainLayout>
  );
}

export default BannedParticipants;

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
