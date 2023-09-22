import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import AgeCheckEditForm from "../../../../components/Camel/AgeCheck/AgeCheckEditForm";
import {
  getAgeBreedCheckAppointments,
  getAgeBreedCheckDetailById,
} from "../../../../store/slices/ageBreedCheckSlice";
import { Card } from "antd";
import {
  getAgeCheckDecisionType,
  getDecisionMode,
  getRaceTrackList,
} from "../../../../store/slices/commonSlice";
import AgeCheckAppointments from "../../../../components/Camel/AgeCheck/AgeCheckAppointments";

function EditAgeCheck() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [fetchDataNow, setFetchDataNow] = useState(false);

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  useEffect(() => {
    if (router.isReady && fetchDataNow) {
      dispatch(
        getAgeBreedCheckDetailById({
          ageCheckId: router?.query?.AgeCheckId,
        })
      );
      dispatch(
        getAgeBreedCheckAppointments({
          checkId: router?.query?.AgeCheckId,
        })
      );
      dispatch(getDecisionMode({}));
      dispatch(getRaceTrackList({}));
      dispatch(getAgeCheckDecisionType({}));
    }
  }, [dispatch, router, fetchDataNow]);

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
            title: (
              <Link href="/Camel/AgeCheck/" locale={router?.locale}>
                {t("common:bread_crumb_title_age_check")}
              </Link>
            ),
          },
          {
            title: t("common:bread_crumb_title_edit_age_check"),
          },
        ]}
      />
      <Card>
        <AgeCheckEditForm />
      </Card>
      {/* <AgeCheckAppointments /> */}
    </MainLayout>
  );
}

export default EditAgeCheck;

export async function getStaticPaths() {
  return {
    paths: [
      { params: { AgeCheckId: "AgeCheckId" }, locale: "en" },
      { params: { AgeCheckId: "AgeCheckId" }, locale: "ar" },
    ],
    fallback: true,
  };
}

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
