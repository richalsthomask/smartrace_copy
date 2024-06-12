import React, { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import AgeCheckContent from "../../../components/Camel/AgeCheck";
import Buttons from "../../../components/Buttons";
import { resetAgeBreedCheckDetails } from "../../../store/slices/ageBreedCheckSlice";
import { useDispatch } from "react-redux";
import { useRouter } from "next/router";
import {
  formModalFiveToggler,
  formModalFourToggler,
  getAgeBreedCheckStatus,
} from "../../../store/slices/commonSlice";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";
function AgeCheck() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (router.isReady) {
      dispatch(getAgeBreedCheckStatus({}));
    }
  }, [dispatch, router]);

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
            title: t("common:bread_crumb_title_age_check"),
          },
        ]}
        buttonSectionChildren={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Add
              onClick={() => {
                dispatch(formModalFiveToggler(true));
                dispatch(resetAgeBreedCheckDetails());
                // router.push({
                //   pathname: "/Camel/AgeCheck/NewAgeCheck",
                // });
              }}>
              {t("common:btn_text_new_age_check")}
            </Buttons.Add>
          ) : null
        }
      />
      <AgeCheckContent />
    </MainLayout>
  );
}

export default AgeCheck;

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
