import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  prizeSearchAdditionalColumns,
  prizeSearchColumns,
} from "../../../lib/columns";
import moment from "moment";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import ExtraContent from "../../Camel/ExtraContent";
import CardTitle from "../../CustomCard/CardTitle";
import { getPrizeSearchList } from "../../../store/slices/prizeSearchSlice";
import _ from "lodash";
import { ITEMS_PER_PAGE, colors } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import { Table as AntdTable } from "antd";

function ContentList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { prizeSearchList, prizeSearchListStatus, TotalRecords, filters } =
    useSelector((state: any) => state.prizeSearch);

  const [columns, setColumns] = useState(prizeSearchColumns(t, router?.locale));

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = prizeSearchList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `PrizeSearchList_${date}`, `Sheet`);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
  };

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      fetchData();
    }
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API

    dispatch(
      getPrizeSearchList({
        ...filters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:prize_search_card_title")}
          subTitle={false}
        />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={prizeSearchAdditionalColumns(t, router?.locale)}
          additionalButtons={false}
        />
      }
    >
      {prizeSearchListStatus === "loading" ? (
        <TableLoader />
      ) : prizeSearchList?.length < 1 ? (
        <NotFound description={t("common:no_prize_search")} />
      ) : (
        <Table
          columns={columns}
          dataSource={prizeSearchList}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={paginationConfig}
          summary={(pageData: any) => {
            let totalCashAmount = 0;
            let totalSettlementAmount = 0;
            let totalClaimSettlmentAmount = 0;
            let totalPayableAmount = 0;
            let totalPaidAmount = 0;
            let totalClaimCreditAmount = 0;
            let totalClaimPaidAmount = 0;
            let totalClaimDebitAdjustAmount = 0;
            pageData.forEach(
              ({
                PrizeDetail,
                RaceResult,
              }: {
                PrizeDetail: any;
                RaceResult: any;
              }) => {
                totalCashAmount += PrizeDetail?.CashAmount;
                totalSettlementAmount +=
                  RaceResult?.PrizeSheet?.SettlementAmount || 0;
                totalClaimSettlmentAmount +=
                  RaceResult?.PrizeSheet?.ClaimSettlmentAmount || 0;
                totalPayableAmount +=
                  RaceResult?.PrizeSheet?.PayableAmount || 0;
                totalPaidAmount += RaceResult?.PrizeSheet?.PaidAmount || 0;
                totalClaimCreditAmount +=
                  RaceResult?.PrizeSheet?.ClaimCreditAmount || 0;
                totalClaimPaidAmount +=
                  RaceResult?.PrizeSheet?.ClaimPaidAmount || 0;
                totalClaimDebitAdjustAmount +=
                  RaceResult?.PrizeSheet?.ClaimDebitAdjustAmount || 0;
              }
            );

            return (
              <AntdTable.Summary.Row
                style={{
                  background: colors.SATINWHITE,
                }}
              >
                <AntdTable.Summary.Cell index={0}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={1}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={2}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={3}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={4}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={5}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={6}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={7}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={8}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={9}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={10}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={11}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={12}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    {totalCashAmount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={13}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    {totalSettlementAmount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={14}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    {totalClaimSettlmentAmount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={15}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    {totalPayableAmount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={16}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    {totalPaidAmount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={17}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    {totalClaimCreditAmount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={18}>
                  {" "}
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    {totalClaimPaidAmount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={19}>
                  {" "}
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    {totalClaimDebitAdjustAmount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={20}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={21}></AntdTable.Summary.Cell>
              </AntdTable.Summary.Row>
            );
          }}
        />
      )}
    </Card>
  );
}

export default ContentList;
