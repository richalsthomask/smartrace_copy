import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  fineListAdditionalColumns,
  fineListColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { getFineList } from "../../../store/slices/fineSlice";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import DocumentViewer from "../../DocumentViewer";
import { documentViewerToggler } from "../../../store/slices/commonSlice";

function FineListContent({
  currentPage,
  setCurrentPage,
}: {
  currentPage: number;
  setCurrentPage: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  const { fineList, fineListStatus, TotalRecords, filters } = useSelector(
    (state: any) => state.fine
  );
  const [fetchDataNow, setFetchDataNow] = useState(false);
  const [selectedFineId, setSelectedFineId] = useState<any>(null);

  const handleRefNoClick = (FineId: any) => {
    router.push({
      pathname: "/ResultManagement/FineSummary/[FineId]",
      query: { FineId: FineId },
    });
  };

  const handleDocumentViewerClick = (id: any) => {
    setSelectedFineId(id);
    dispatch(documentViewerToggler(true));
  };

  const [columns, setColumns] = useState(
    fineListColumns(
      t,
      router?.locale,
      handleRefNoClick,
      handleDocumentViewerClick
    )
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = fineList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Result-Management-${date}`,
      `Fine-Summary-List-${date}`
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  useEffect(() => {
    if (fetchDataNow) {
      fetchData();
    }
  }, [fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getFineList({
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
    <Fragment>
      <Card
        title={
          <CardTitle
            title={t("common:fine_detail_payment_details_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={fineListAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {fineListStatus === "loading" ? (
          <TableLoader />
        ) : fineList?.length < 1 ? (
          <NotFound description={t("common:no_fine_list")} />
        ) : (
          <Table
            columns={columns}
            dataSource={fineList}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <DocumentViewer keyValue={selectedFineId} docSource="FNM" />
    </Fragment>
  );
}

export default FineListContent;
