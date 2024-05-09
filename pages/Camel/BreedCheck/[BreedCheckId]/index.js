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
  getBreedCheckDecisionType,
  getDecisionMode,
  getRaceTrackList,
} from "../../../../store/slices/commonSlice";
import BreedCheckAppointments from "../../../../components/Camel/BreedCheck/BreedCheckAppointments";
import BreedCheckInProgressResults from "../../../../components/Camel/BreedCheck/BreedCheckInProgressResults";
import BreedCheckEditForm from "../../../../components/Camel/BreedCheck/BreedCheckEditForm";

function EditBreedCheck() {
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
          ageCheckId: router?.query?.BreedCheckId,
        })
      );

      dispatch(getDecisionMode({}));
      dispatch(getRaceTrackList({}));
      dispatch(getBreedCheckDecisionType({}));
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
              <Link href="/Camel/BreedCheck/" locale={router?.locale}>
                {t("common:bread_crumb_title_breed_check")}
              </Link>
            ),
          },
          {
            title: t("common:bread_crumb_title_edit_breed_check"),
          },
        ]}
      />
      <Card>
        <BreedCheckEditForm />
      </Card>
      {ageBreedCheckDetails?.InProgressResultsCount > 0 ? (
        <Fragment>
          <Divider />
          <BreedCheckInProgressResults />
        </Fragment>
      ) : null}
      {ageBreedCheckDetails?.IsAppointmentRequired ? (
        <Fragment>
          <Divider />
          <BreedCheckAppointments />
        </Fragment>
      ) : null}
    </MainLayout>
  );
}

export default EditBreedCheck;

export async function getStaticPaths() {
  return {
    paths: [
      { params: { BreedCheckId: "BreedCheckId" }, locale: "en" },
      { params: { BreedCheckId: "BreedCheckId" }, locale: "ar" },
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
