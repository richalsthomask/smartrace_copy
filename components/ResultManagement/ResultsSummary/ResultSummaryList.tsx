import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  resultSummaryAdditionalColumns,
  resultSummaryColumns,
} from "../../../lib/columns";
import { exportTableToExcel } from "../../../lib/exportUtils";
import moment from "moment";
import { ITEMS_PER_PAGE, colors } from "../../../lib/constants";
import {
  bulkVerifyResult,
  getResultSummaryList,
  verifyResult,
} from "../../../store/slices/resultsSummarySlice";
import _ from "lodash";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { Table as AntdTable } from "antd";
import Buttons from "../../Buttons";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";

function ResultSummaryList({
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

  const {
    resultSummaryList,
    resultSummaryListStatus,
    TotalRecords,
    filters,
    pendingRounds,
    buttonLoader,
  } = useSelector((state: any) => state.resultsSummary);

  const handleResultVerify = async (resultId: any) => {
    const resultAction = await dispatch(
      verifyResult({ SelectedRoundId: resultId }) as any
    );
    if (verifyResult.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:result_summary_verified_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleResultBulkVerify = async () => {
    const resultAction = await dispatch(
      bulkVerifyResult({ SelectedRoundIds: pendingRounds }) as any
    );
    if (bulkVerifyResult.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:result_summary_bulk_verified_successfully"),
          type: "success",
        })
      );
      fetchData();
    }
  };

  const [columns, setColumns] = useState(
    resultSummaryColumns(
      t,
      router?.locale,
      router?.pathname,
      handleResultVerify,
      buttonLoader === "loading"
    )
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = resultSummaryList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `ResultSummaryList_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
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
      getResultSummaryList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        ...filters,
      }) as any
    );
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:result_summary_card_title")}
          subTitle={false}
        />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={resultSummaryAdditionalColumns(t, router?.locale)}
          additionalButtons={
            useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Edit"
            ) &&
            resultSummaryList?.length > 0 &&
            pendingRounds ? (
              <Buttons.Button
                loading={buttonLoader === "loading"}
                onClick={() => {
                  handleResultBulkVerify();
                }}>
                {t("common:button_text_bulk_verify")}
              </Buttons.Button>
            ) : null
          }
        />
      }>
      {resultSummaryListStatus === "loading" ? (
        <TableLoader />
      ) : resultSummaryList?.length < 1 ? (
        <NotFound description={t("common:no_result_summary")} />
      ) : (
        <Table
          columns={columns}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          pagination={paginationConfig}
          dataSource={resultSummaryList}
          rowKey={(row: { Id: any }) => row.Id}
          summary={(pageData: any) => {
            let totalNoOfParticipants = 0;
            let totalPrizeCount = 0;
            let totalTotalRanks = 0;
            let totalLabTestCount = 0;
            let totalSuccessTest = 0;
            let totalFailedTest = 0;
            let totalPendingLabTest = 0;
            let totalCancelled = 0;
            pageData.forEach(
              ({
                NoOfParticipants,
                PrizeCount,
                TotalRanks,
                LabTestCount,
                SuccessTest,
                FailedTest,
                PendingLabTest,
                Cancelled,
              }: {
                NoOfParticipants: any;
                PrizeCount: any;
                TotalRanks: any;
                LabTestCount: any;
                SuccessTest: any;
                FailedTest: any;
                PendingLabTest: any;
                Cancelled: any;
              }) => {
                totalNoOfParticipants += NoOfParticipants;
                totalPrizeCount += PrizeCount;
                totalTotalRanks += TotalRanks;
                totalLabTestCount += LabTestCount;
                totalSuccessTest += SuccessTest;
                totalFailedTest += FailedTest;
                totalPendingLabTest += PendingLabTest;
                totalCancelled += Cancelled;
              }
            );

            return (
              <AntdTable.Summary.Row
                style={{
                  background: colors.SATINWHITE,
                }}>
                <AntdTable.Summary.Cell index={0}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={1}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}>
                    {totalNoOfParticipants}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={2}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}>
                    {totalPrizeCount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={3}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}>
                    {totalTotalRanks}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={4}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}>
                    {totalLabTestCount}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={5}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}>
                    {totalSuccessTest}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={6}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}>
                    {totalFailedTest}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={7}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}>
                    {totalPendingLabTest}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={8}>
                  <p
                    style={{
                      color: colors?.WHITEASHEAVEN,
                      fontSize: "16px",
                      fontWeight: 600,
                    }}>
                    {totalCancelled}
                  </p>
                </AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={9}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={10}></AntdTable.Summary.Cell>
                <AntdTable.Summary.Cell index={11}></AntdTable.Summary.Cell>
              </AntdTable.Summary.Row>
            );
          }}
        />
      )}
    </Card>
  );
}

export default ResultSummaryList;
