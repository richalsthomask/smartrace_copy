import React from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { resetCamel } from "../../../store/slices/camelSlice";
import { formModalToggler } from "../../../store/slices/commonSlice";
import BannedCamelsContent from "../../../components/Camel/BannedCamel";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

function BannedCamels() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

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
            title: t("common:bread_crumb_title_banned_camels"),
          },
        ]}
        buttonSectionChildren={
          <Buttons.Add
            onClick={() => {
              dispatch(formModalToggler(true));
              dispatch(resetCamel());
            }}
          >
            {t("common:btn_text_new_camel_ban")}
          </Buttons.Add>
        }
      />
      <BannedCamelsContent />
    </MainLayout>
  );
}

export default BannedCamels;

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
