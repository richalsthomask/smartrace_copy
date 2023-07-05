import React from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { formModalToggler } from "../../../store/slices/commonSlice";
import SelfTrainginContent from "../../../components/Camel/SeflTraining";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

function SelfTraining() {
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
            title: t("common:bread_crumb_title_self_training"),
          },
        ]}
        buttonSectionChildren={
          <Buttons.Add onClick={() => dispatch(formModalToggler(true))}>
            {t("common:btn_text_new_self_train")}
          </Buttons.Add>
        }
      />
      <SelfTrainginContent />
    </MainLayout>
  );
}

export default SelfTraining;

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
