import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import FineManagementContent from "../../../components/Camel/FineManagement";
import Buttons from "../../../components/Buttons";
import { useDispatch } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { useRouter } from "next/router";
import _ from "lodash";

function FineManagement() {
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
            title: t("common:bread_crumb_title_fine_management"),
          },
        ]}
        buttonSectionChildren={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Button
              onClick={() => {
                dispatch(formModalToggler(true));
              }}
            >
              {t("common:btn_text_new_fine")}
            </Buttons.Button>
          ) : null
        }
      />
      <FineManagementContent />
    </MainLayout>
  );
}

export default FineManagement;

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
