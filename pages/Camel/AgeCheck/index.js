import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import AgeCheckContent from "../../../components/Camel/AgeCheck";
import Buttons from "../../../components/Buttons";
import {
  generateAgeCheckMessage,
  resetAgeBreedCheckDetails,
} from "../../../store/slices/ageBreedCheckSlice";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import {
  formModalFiveToggler,
  formModalFourToggler,
  getAgeBreedCheckStatus,
} from "../../../store/slices/commonSlice";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";
import { Space } from "antd";
function AgeCheck() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [showMessageSendingButton, setShowMessageSendingButton] =
    useState(false);

  const { ageBreedCheckCamels, fetchingStatus } = useSelector(
    (state) => state.ageBreedCheck
  );

  useEffect(() => {
    if (router.isReady) {
      dispatch(getAgeBreedCheckStatus({}));
    }
  }, [dispatch, router]);

  useEffect(() => {
    if (fetchingStatus === "succeeded" && ageBreedCheckCamels.length > 0) {
      const status1And2Count = _.filter(
        ageBreedCheckCamels,
        (camel) => camel.Status === 1 || camel.Status === 2
      ).length;
      if (status1And2Count > 0) {
        setShowMessageSendingButton(true);
      } else {
        setShowMessageSendingButton(false);
      }
    }
  }, [fetchingStatus, ageBreedCheckCamels]);

  console.log("showMessageSendingButton", showMessageSendingButton);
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
          <Space>
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Edit"
            ) && showMessageSendingButton ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalFourToggler(true));
                  dispatch(generateAgeCheckMessage({}));
                }}>
                {t("common:btn_text_send_pending_age_check_message")}
              </Buttons.Button>
            ) : null}
            {useCreateEditDeleteAccess(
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
            ) : null}
          </Space>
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
