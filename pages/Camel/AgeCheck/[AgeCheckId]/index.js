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
import { Card, Divider, Layout } from "antd";
import {
  getAgeBreedCheckStatus,
  getAgeCheckDecisionType,
  getDecisionMode,
  getRaceTrackList,
} from "../../../../store/slices/commonSlice";
import AgeCheckAppointments from "../../../../components/Camel/AgeCheck/AgeCheckAppointments";
import AgeCheckInProgressResults from "../../../../components/Camel/AgeCheck/AgeCheckInProgressResults";
import { FormLoader } from "../../../../components/Loaders";
import Buttons from "../../../../components/Buttons";

function EditAgeCheck() {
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
  } = useSelector((state) => state.ageBreedCheck);

  useEffect(() => {
    if (router.isReady) {
      dispatch(
        getAgeBreedCheckDetailById({ ageCheckId: router?.query?.AgeCheckId })
      );
      dispatch(getDecisionMode({}));
      dispatch(getRaceTrackList({}));
      dispatch(getAgeCheckDecisionType({}));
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
  console.log(
    "ageBreedCheckInProgressResults",
    ageBreedCheckInProgressResults?.length > 0,
    showInprogressResultsTable
  );
  return (
    <MainLayout>
      <ContentHeader
        title={t("common:camel_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          { title: t("common:bread_crumb_title_camel_management") },
          {
            title: (
              <Link href="/Camel/AgeCheck/" locale={router?.locale}>
                {t("common:bread_crumb_title_age_check")}
              </Link>
            ),
          },
          { title: t("common:bread_crumb_title_edit_age_check") },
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
        <AgeCheckEditForm />
      </Card>
      {showInprogressResultsTable && (
        <Fragment>
          <Divider />
          <AgeCheckInProgressResults />
        </Fragment>
      )}
      {ageBreedCheckDetails?.IsAppointmentRequired && (
        <Fragment>
          <Divider />
          <AgeCheckAppointments />
        </Fragment>
      )}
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
    },
  };
}
