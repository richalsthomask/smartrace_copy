import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import ReRankingContent from "../../../components/ResultManagement/ReRanking";
import { useDispatch } from "react-redux";
import { getAsynchReRankProcessStatus } from "../../../store/slices/reRankingSlice";

function ReRanking() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAsynchReRankProcessStatus({}));
  }, [dispatch]);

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
            title: t("common:bread_crumb_title_re_ranking"),
          },
        ]}
        buttonSectionChildren={false}
      />
      <ReRankingContent />
    </MainLayout>
  );
}

export default ReRanking;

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
