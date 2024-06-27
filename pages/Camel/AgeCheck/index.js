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
  const dispatch = useDispatch();

  useEffect(() => {
    if (router.isReady) {
      dispatch(getAgeBreedCheckStatus({}));
    }
  }, [dispatch, router]);

  return (
    <MainLayout>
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
