import { serverSideTranslations } from "next-i18next/serverSideTranslations";
<<<<<<< HEAD
import React, { useEffect, useState } from "react";
=======
import React from "react";
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
<<<<<<< HEAD
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { getLabTestDetailsById } from "../../../../store/slices/labResultSlice";
=======
import { useDispatch } from "react-redux";
import Link from "next/link";
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238

function LabResultDetails() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

<<<<<<< HEAD
  const [fetchDataNow, setFetchDataNow] = useState(false);

  const { labTestDetails, labTestDetailsStatus } = useSelector(
    (state) => state.labResult
  );

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  useEffect(() => {
    if (router.isReady && fetchDataNow) {
      dispatch(
        getLabTestDetailsById({ labResultId: router?.query?.LabResultId })
      );
    }
  }, [dispatch, router, fetchDataNow]);

=======
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
  return (
    <MainLayout>
      <ContentHeader
        title={t("common:result_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_result_management"),
          },
          {
            title: (
              <Link
                href="/ResultManagement/LabResults/"
                locale={router?.locale}
              >
                {t("common:bread_crumb_title_lab_results")}
              </Link>
            ),
          },
          {
            title: t("common:bread_crumb_title_edit_lab_result"),
          },
        ]}
      />
    </MainLayout>
  );
}

export default LabResultDetails;

export async function getStaticPaths() {
  return {
    paths: [
      { params: { LabResultId: "LabResultId" }, locale: "en" },
      { params: { LabResultId: "LabResultId" }, locale: "ar" },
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
