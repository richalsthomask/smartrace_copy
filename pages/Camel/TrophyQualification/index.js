import React from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { resetCamel } from "../../../store/slices/camelSlice";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import TrophyQualificationContent from "../../../components/Camel/TrophyQualification";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { useRouter } from "next/router";
import _ from "lodash";

function TrophyQualification() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:camel_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_camel_management"),
          },
          {
            title: t("common:bread_crumb_title_trophy_qualification"),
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
                dispatch(resetCamel());
              }}>
              {t("common:btn_text_new_trophy_qualification")}
            </Buttons.Add>
          ) : null
        }
      />
      <TrophyQualificationContent />
    </MainLayout>
  );
}

export default TrophyQualification;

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
