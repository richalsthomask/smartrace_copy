import React, { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import {
  getAgeBreedCheckAppointments,
  getAgeBreedCheckDetailById,
  getAgeBreedCheckInProgressResults,
} from "../../../../store/slices/ageBreedCheckSlice";
import { Card, Divider, Layout } from "antd";
import {
  getAgeBreedCheckStatus,
  getBreedCheckDecisionType,
  getDecisionMode,
  getRaceTrackList,
} from "../../../../store/slices/commonSlice";
import BreedCheckAppointments from "../../../../components/Camel/BreedCheck/BreedCheckAppointments";
import BreedCheckInProgressResults from "../../../../components/Camel/BreedCheck/BreedCheckInProgressResults";
import BreedCheckEditForm from "../../../../components/Camel/BreedCheck/BreedCheckEditForm";
import { FormLoader } from "../../../../components/Loaders";
import Buttons from "../../../../components/Buttons";

function EditBreedCheck() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [showInprogressResultsTable, setShowInprogressResultsTable] =
    useState(false);

  const {
    ageBreedCheckDetails,
    ageBreedCheckDetailsFetchingStatus,
    ageBreedCheckInProgressResults,
    ageBreedCheckAppointmentEnabled
  } = useSelector((state) => state.ageBreedCheck);

  useEffect(() => {
    if (router.isReady) {
      dispatch(
        getAgeBreedCheckDetailById({ ageCheckId: router?.query?.BreedCheckId })
      );
      dispatch(getDecisionMode({}));
      dispatch(getRaceTrackList({}));
      dispatch(getBreedCheckDecisionType({}));
      dispatch(getAgeBreedCheckStatus({}));
    }
  }, [dispatch, router]);

  useEffect(() => {
    if (
      ageBreedCheckDetails &&
      ageBreedCheckDetailsFetchingStatus === "succeeded"
    ) {
      if (ageBreedCheckDetails.IsAppointmentRequired) {
        dispatch(
          getAgeBreedCheckAppointments({ checkId: ageBreedCheckDetails?.Id })
        );
      }
      // if (ageBreedCheckDetails.InProgressResultsCount > 0) {
      //   dispatch(
      //     getAgeBreedCheckInProgressResults({
      //       camelId: ageBreedCheckDetails?.CamelId,
      //     })
      //   );
      // }
      if (ageBreedCheckInProgressResults?.length > 0) {
        setShowInprogressResultsTable(true);
      }
      setLoading(false);
    }
  }, [ageBreedCheckDetails, ageBreedCheckDetailsFetchingStatus, dispatch]);

  if (loading) {
    return (
      <Layout style={{ minHeight: "100vh" }}>
        <Card>
          <FormLoader />
        </Card>
      </Layout>
    );
  }

  return (
    <>
      <ContentHeader
        title={t("common:camel_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          { title: t("common:bread_crumb_title_camel_management") },
          {
            title: (
              <Link href="/Camel/BreedCheck/" locale={router?.locale}>
                {t("common:bread_crumb_title_breed_check")}
              </Link>
            ),
          },
          { title: t("common:bread_crumb_title_edit_breed_check") },
        ]}
        buttonSectionChildren={
          <Buttons.Button
            filled={false}
            onClick={() => {
              router.back();
            }}>
            {t("common:button_text_back")}
          </Buttons.Button>
        }
      />
      <Card>
        <BreedCheckEditForm />
      </Card>
      {showInprogressResultsTable && (
        <Fragment>
          <Divider />
          <BreedCheckInProgressResults />
        </Fragment>
      )}
      {ageBreedCheckAppointmentEnabled && (
        <Fragment>
          <Divider />
          <BreedCheckAppointments />
        </Fragment>
      )}
    </>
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
    },
  };
}
