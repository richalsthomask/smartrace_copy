import React from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { resetCamel } from "../../../store/slices/camelSlice";
import { formModalToggler } from "../../../store/slices/commonSlice";
import LocalCamelsContent from "../../../components/Camel/LocalCamel";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { useRouter } from "next/router";
import _ from "lodash";

function LocalCamels() {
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
            title: t("common:bread_crumb_title_local_camels"),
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
              }}
            >
              {t("common:btn_text_new_local_camel")}
            </Buttons.Add>
          ) : null
        }
      />
      <LocalCamelsContent />
    </MainLayout>
  );
}

export default LocalCamels;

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
