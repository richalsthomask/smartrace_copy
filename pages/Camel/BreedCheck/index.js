import React, { useEffect } from "react";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import Buttons from "../../../components/Buttons";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useRouter } from "next/router";
import BreedCheckContent from "../../../components/Camel/BreedCheck";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { resetAgeBreedCheckDetails } from "../../../store/slices/ageBreedCheckSlice";
import {
  formModalFiveToggler,
  getAgeBreedCheckStatus,
} from "../../../store/slices/commonSlice";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";

function BreedCheck() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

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
            title: t("common:bread_crumb_title_breed_check"),
          },
        ]}
        buttonSectionChildren={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Add
              onClick={() => {
                dispatch(resetAgeBreedCheckDetails());
                dispatch(formModalFiveToggler(true));
                // router.push({
                //   pathname: "/Camel/BreedCheck/NewBreedCheck",
                // });
              }}>
              {t("common:btn_text_new_breed_check")}
            </Buttons.Add>
          ) : null
        }
      />
      <BreedCheckContent />
    </MainLayout>
  );
}

export default BreedCheck;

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
