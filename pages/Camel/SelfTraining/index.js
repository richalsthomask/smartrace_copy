import React from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { formModalToggler } from "../../../store/slices/commonSlice";
import SelfTrainginContent from "../../../components/Camel/SeflTraining";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { useRouter } from "next/router";
import _ from "lodash";

function SelfTraining() {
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
            title: t("common:bread_crumb_title_self_training"),
          },
        ]}
        buttonSectionChildren={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Add onClick={() => dispatch(formModalToggler(true))}>
              {t("common:btn_text_new_self_train")}
            </Buttons.Add>
          ) : null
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
