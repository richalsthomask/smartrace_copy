import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import FineManagementContent from "../../../components/ResultManagement/FineManagement";
import Buttons from "../../../components/Buttons";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { useDispatch } from "react-redux";

function FineManagement() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:result_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_result_management"),
          },
          {
            title: t("common:bread_crumb_title_fine_management"),
          },
        ]}
        buttonSectionChildren={
          <Buttons.Button
            onClick={() => {
              dispatch(formModalToggler(true));
            }}
          >
            {t("common:btn_text_new_fine")}
          </Buttons.Button>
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
