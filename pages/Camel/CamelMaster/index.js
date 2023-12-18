import { useTranslation } from "react-i18next";
import React, { createContext, useState } from "react";
import Buttons from "../../../components/Buttons";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import SearchCamelContent from "../../../components/Camel/SearchCamel";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useDispatch } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { resetCamel } from "../../../store/slices/camelSlice";

function CamelMaster() {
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
            title: t("common:bread_crumb_title_search_camels"),
          },
        ]}
        buttonSectionChildren={
          <Buttons.Add
            onClick={() => {
              dispatch(formModalToggler(true));
              dispatch(resetCamel());
            }}
          >
            {t("common:btn_text_new_camel")}
          </Buttons.Add>
        }
      />
      <SearchCamelContent />
    </MainLayout>
  );
}

export default CamelMaster;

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
