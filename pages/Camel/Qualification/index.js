import React from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { formModalToggler } from "../../../store/slices/commonSlice";
import QualificationContent from "../../../components/Camel/Qualification";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { useRouter } from "next/router";
import _ from "lodash";

function Qualification() {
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
            title: t("common:bread_crumb_title_qualifications"),
          },
        ]}
        buttonSectionChildren={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Add onClick={() => dispatch(formModalToggler(true))}>
              {t("common:btn_text_new_qualification")}
            </Buttons.Add>
          ) : null
        }
      />
      <QualificationContent />
    </MainLayout>
  );
}

export default Qualification;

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
