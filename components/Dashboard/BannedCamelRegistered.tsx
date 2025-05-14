import React, { useEffect, useState } from "react";
import { getCamelBanList } from "../../store/slices/dashboardSlice";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../lib/constants";
import { bannedCamelDashboardColumns } from "../../lib/columns";
import { TableLoader } from "../Loaders";
import NotFound from "../NotFound";
import Table from "../../components/CustomTable";
import Card from "../../components/CustomCard";
import CardTitle from "../CustomCard/CardTitle";
import DevExpressTable from "../devExpressTable/Table";
import { TableBlackText } from "../Titles";
import moment from "moment";

function BannedCamelRegistered({
  currentPage,
  setCurrentPage,
  fetchDataNow,
}: {
  currentPage: any;
  setCurrentPage: any;
  fetchDataNow: boolean;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { bannedCamelsList, bannedCamelsListStatus, TotalRecords } =
    useSelector((state: any) => state.dashboard);

  useEffect(() => {
    if (fetchDataNow) {
      fetchData();
    }
  }, [currentPage, fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * 5;
    const endIndex = currentPage * 5 - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getCamelBanList({
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: 5,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
  };

  return (
    // <>
    //  {/* <Card
    //     title={
    //       <CardTitle
    //         title={t("common:dashboard_banned_camels_card_title")}
    //         subTitle={false}
    //       />
    //     }
    //   >
    //     {bannedCamelsListStatus === "loading" ? (
    //       <TableLoader />
    //     ) : bannedCamelsList?.length < 1 ? (
    //       <NotFound description={t("common:no_banned_camels_found")} />
    //     ) : (
    //       <Table
    //         columns={bannedCamelDashboardColumns(t, router?.locale)}
    //         dataSource={bannedCamelsList}
    //         scroll={{ x: 1000 }}
    //         currentPage={currentPage}
    //         onChange={handleTableChange}
    //         rowKey={(row: { Id: any }) => row.Id}
    //         pagination={paginationConfig}
    //       />
    //     )}
    //   </Card>
    // </> */}
    <DevExpressTable
      keyExpr="NeckNumber"
      enableButtons={false}
      defaultPageSize={5}
      data={bannedCamelsList}
      loading={bannedCamelsListStatus === "loading"}
      smallLoading
      emptyTableMessage={t("common:no_banned_camels_found")}
      tableTitle={t("common:dashboard_banned_camels_card_title")}
      columns={[
        {
          label: t("common:trophy_qualification_table_column_Event"),
          value: "EventName",
        },
        {
          label: t("common:trophy_qualification_table_column_RaceDate"),
          value: "RaceDate",
          dataType: "date",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData?.data?.RaceDate
                ? moment(cellData?.data?.RaceDate).format("DD/MM/YYYY")
                : "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:trophy_qualification_table_column_Track"),
          value: "Track",
        },
        {
          label: t("common:trophy_qualification_table_column_Round"),
          value: "RoundName",
        },
        {
          label: t("common:age_breed_check_table_column_NeckNumber"),
          value: "NeckNumber",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
        {
          label: t(
            "common:dashboard_card_renewal_requests_table_column_camel_name"
          ),
          value: "CamelName",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:search_camels_table_column_microchip_number"),
          value: "MicrochipNo",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
      ]}
    />
  );
}

export default BannedCamelRegistered;
