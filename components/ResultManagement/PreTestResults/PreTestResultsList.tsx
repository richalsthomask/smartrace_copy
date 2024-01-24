import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  preTestResultAdditionalColumns,
  preTestResultColumns,
} from "../../../lib/columns";
import {
  documentUploadFormToggler,
  documentViewerToggler,
} from "../../../store/slices/commonSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { getPreTestResultList } from "../../../store/slices/preTestResultSlice";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import DocumentUpload from "../../DocumentUpload";
import DocumentViewer from "../../DocumentViewer";

function PreTestResultsList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setSetSelectedPreTestResult,
  selectedPreTestResult,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setSetSelectedPreTestResult: any;
  selectedPreTestResult: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { preTestResults, preTestResultsStatus, TotalRecords, filters } =
    useSelector((state: any) => state.preTestResult);

  const handleTestNoClick = (LabResultId: any) => {
    router.push({
      pathname: "/ResultManagement/LabResults/[LabResultId]",
      query: { LabResultId: LabResultId },
    });
  };

  const handleBloodTest = async (result: any) => {
    setSetSelectedPreTestResult(result);
  };

  const handleUrineTest = async (result: any) => {
    setSetSelectedPreTestResult(result);
  };

  const handleDocumentAddClick = (record: any) => {
    setSetSelectedPreTestResult(record);
    dispatch(documentUploadFormToggler(true));
  };

  const handleDocumentViewerClick = (record: any) => {
    setSetSelectedPreTestResult(record);
    dispatch(documentViewerToggler(true));
  };

  const [columns, setColumns] = useState(
    preTestResultColumns(
      t,
      router?.locale,
      handleBloodTest,
      handleUrineTest,
      handleTestNoClick,
      handleDocumentAddClick,
      handleDocumentViewerClick
    )
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = preTestResults.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `PreTestResultList_${date}`, `Sheet`);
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
      getPreTestResultList({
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
    <Fragment>
      <Card
        title={
          <CardTitle
            title={t("common:pre_test_results_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={preTestResultAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={false}
          />
        }
      >
        {preTestResultsStatus === "loading" ? (
          <TableLoader />
        ) : preTestResults?.length < 1 ? (
          <NotFound description={t("common:no_pre_test_results")} />
        ) : (
          <Table
            columns={columns}
            dataSource={preTestResults}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <DocumentUpload keyValue={selectedPreTestResult?.Id} docSource="PRT" />
      <DocumentViewer keyValue={selectedPreTestResult?.Id} docSource="PRT" />
    </Fragment>
  );
}

export default PreTestResultsList;
