import React, { useEffect, useState } from "react";
import { getParticipantBanList } from "../../store/slices/dashboardSlice";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../lib/constants";
import { bannedParticipantDashboardColumns } from "../../lib/columns";
import { TableLoader } from "../Loaders";
import NotFound from "../NotFound";
import Table from "../../components/CustomTable";
import Card from "../../components/CustomCard";
import CardTitle from "../CustomCard/CardTitle";

function BannedParticipantRegistered({
  currentPageP,
  setCurrentPageP,
  fetchDataNow,
}: {
  currentPageP: any;
  setCurrentPageP: any;
  fetchDataNow: boolean;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    bannedParticipantsList,
    bannedParticipantsListStatus,
    PTotalRecords,
  } = useSelector((state: any) => state.dashboard);

  useEffect(() => {
    console.log("534534", currentPageP);
    if (fetchDataNow) {
      console.log("67567567", currentPageP);
      fetchData();
    }
  }, [currentPageP, fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPageP - 1) * 5;
    const endIndex = currentPageP * 5 - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getParticipantBanList({
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPageP(pagination.current);
  };

  const paginationConfig = {
    current: currentPageP,
    pageSize: 5,
    total: PTotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:dashboard_banned_participant_card_title")}
          subTitle={false}
        />
      }
    >
      {bannedParticipantsListStatus === "loading" ? (
        <TableLoader />
      ) : bannedParticipantsList?.length < 1 ? (
        <NotFound description={t("common:no_banned_participant_found")} />
      ) : (
        <Table
          columns={bannedParticipantDashboardColumns(t, router?.locale)}
          dataSource={bannedParticipantsList}
          scroll={{ x: 1000 }}
          currentPageP={currentPageP}
          onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={paginationConfig}
        />
      )}
    </Card>
  );
}

export default BannedParticipantRegistered;
