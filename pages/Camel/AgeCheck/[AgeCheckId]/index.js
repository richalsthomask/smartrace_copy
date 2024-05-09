import React, { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import AgeCheckEditForm from "../../../../components/Camel/AgeCheck/AgeCheckEditForm";
import {
  getAgeBreedCheckAppointments,
  getAgeBreedCheckDetailById,
  getAgeBreedCheckInProgressResults,
} from "../../../../store/slices/ageBreedCheckSlice";
import { Card, Divider } from "antd";
import {
  getAgeBreedCheckStatus,
  getAgeCheckDecisionType,
  getDecisionMode,
  getRaceTrackList,
} from "../../../../store/slices/commonSlice";
import AgeCheckAppointments from "../../../../components/Camel/AgeCheck/AgeCheckAppointments";
import AgeCheckInProgressResults from "../../../../components/Camel/AgeCheck/AgeCheckInProgressResults";

function EditAgeCheck() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [fetchDataNow, setFetchDataNow] = useState(false);

  const { ageBreedCheckDetails, ageBreedCheckDetailsFetchingStatus } =
    useSelector((state) => state.ageBreedCheck);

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

      dispatch(getDecisionMode({}));
      dispatch(getRaceTrackList({}));
      dispatch(getAgeCheckDecisionType({}));
      dispatch(getAgeBreedCheckStatus({}));
    }
  }, [dispatch, router, fetchDataNow]);

  useEffect(() => {
    if (
      ageBreedCheckDetails &&
      ageBreedCheckDetailsFetchingStatus === "succeeded"
    ) {
      dispatch(
        getAgeBreedCheckAppointments({
          checkId: ageBreedCheckDetails?.Id,
        })
      );
      dispatch(
        getAgeBreedCheckInProgressResults({
          camelId: ageBreedCheckDetails?.CamelId,
        })
      );
    }
  }, [ageBreedCheckDetails, ageBreedCheckDetailsFetchingStatus]);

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
      {ageBreedCheckDetails?.InProgressResultsCount > 0 ? (
        <Fragment>
          <Divider />
          <AgeCheckInProgressResults />
        </Fragment>
      ) : null}
      {ageBreedCheckDetails?.IsAppointmentRequired ? (
        <Fragment>
          <Divider />
          <AgeCheckAppointments />
        </Fragment>
      ) : null}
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
