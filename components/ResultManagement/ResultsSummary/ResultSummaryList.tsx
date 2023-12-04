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
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { getResultSummaryList } from "../../../store/slices/resultsSummarySlice";
import _ from "lodash";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";

function ResultSummaryList({
  currentPage,
  setCurrentPage,
}: {
  currentPage: number;
  setCurrentPage: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [columns, setColumns] = useState(
    resultSummaryColumns(t, router?.locale)
  );

  const { resultSummaryList, resultSummaryListStatus, TotalRecords, filters } =
    useSelector((state: any) => state.resultsSummary);

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = resultSummaryList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Result-Management-${date}`,
      `Result-Summary-List-${date}`
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };
  console.log("filters", filters);
  useEffect(() => {
    if (!_.isEmpty(filters)) {
      fetchData();
    }
  }, [currentPage]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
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
    pageSize: ITEMS_PER_PAGE,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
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
          additionalButtons={false}
        />
      }
    >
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
        />
      )}
    </Card>
  );
}

export default ResultSummaryList;
