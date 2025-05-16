import React from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import ParticipantContent from "../../../components/Participant/Participants";
import { resetParticipant } from "../../../store/slices/participantSlice";
import { useRouter } from "next/router";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";

function Participants() {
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
            title: t("common:bread_crumb_title_search_participants"),
          },
        ]}
        buttonSectionChildren={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Add
              onClick={() => {
                dispatch(resetParticipant());
                router.push({
                  pathname: "/Participant/Participants/NewParticipant",
                });
              }}
            >
              {t("common:btn_text_new_participant")}
            </Buttons.Add>
          ) : null
        }
      />
      <ParticipantContent />
    </MainLayout>
  );
}

export default Participants;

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
