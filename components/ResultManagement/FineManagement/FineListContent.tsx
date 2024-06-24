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
import { getFineList, setFilters } from "../../../store/slices/fineSlice";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import DocumentViewer from "../../DocumentViewer";
import {
  documentViewerToggler,
  setFilteredCamelsList,
  setFilteredParticipantsList,
} from "../../../store/slices/commonSlice";

function FineListContent({
  currentPage,
  setCurrentPage,
  setPageSize,
  pageSize,
}: {
  currentPage: number;
  setCurrentPage: any;
  setPageSize: any;
  pageSize: number;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { participantsList, camelsList } = useSelector(
    (state: any) => state.common
  );
  const { fineList, fineListStatus, TotalRecords, filters } = useSelector(
    (state: any) => state.fine
  );

  useEffect(() => {
    setFetchDataNow(true);
    if (typeof window !== "undefined") {
      const pageGoToDetails = sessionStorage.getItem("page_go_to_details");
      if (pageGoToDetails === "true") {
        const tempFilter = sessionStorage.getItem("lab_fine_filter");
        const tempParticipantList = sessionStorage.getItem(
          "participants_filtered_list"
        );
        const tempCamelList = sessionStorage.getItem("camels_filtered_list");
        if (typeof tempFilter === "string") {
          const fil = JSON.parse(tempFilter);
          dispatch(setFilters(fil));
        }
        if (typeof tempParticipantList === "string") {
          const part = JSON.parse(tempParticipantList);
          dispatch(setFilteredParticipantsList(part));
        }
        if (typeof tempCamelList === "string") {
          const came = JSON.parse(tempCamelList);
          dispatch(setFilteredCamelsList(came));
        }
        sessionStorage.removeItem("page_go_to_details");
      } else {
        sessionStorage.removeItem("lab_fine_filter");
      }
    }
  }, []);

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      sessionStorage.setItem("lab_fine_filter", JSON.stringify(filters));
      sessionStorage.setItem(
        "participants_filtered_list",
        JSON.stringify(participantsList)
      );
      sessionStorage.setItem(
        "camels_filtered_list",
        JSON.stringify(camelsList)
      );
    }
  }, [filters, participantsList, camelsList, fineList]);

  const [fetchDataNow, setFetchDataNow] = useState(false);
  const [selectedFineId, setSelectedFineId] = useState<any>(null);

  const handleRefNoClick = (FineId: any) => {
    sessionStorage.setItem("page_go_to_details", "true");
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
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = fineList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `FineSummaryList_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  useEffect(() => {
    if (fetchDataNow) {
      fetchData();
    }
  }, [currentPage, pageSize, fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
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
        }>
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
