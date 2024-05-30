import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import LocalCamelFormModal from "./LocalCamelFormModal";
import React, { Fragment, useEffect, useState } from "react";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  localCamelsAdditionalColumns,
  localCamelsColumns,
} from "../../../lib/columns";
import {
  deleteLocalCamels,
  getLocalCamels,
} from "../../../store/slices/localCamelSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";

function LocalCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const deleteLocalCamelsById = async (id: any) => {
    const resultAction = await dispatch(deleteLocalCamels({ Id: id }) as any);
    if (deleteLocalCamels.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:local_camel_single_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    localCamelsColumns(
      t,
      router?.locale,
      router.pathname,
      deleteLocalCamelsById
    )
  );

  const {
    localCamels,
    fetchingStatus,
    TotalRecords,
    filters: localCamelFilters,
  } = useSelector((state: any) => state.localCamel);

  useEffect(() => {
    if (!_.isEmpty(localCamelFilters)) {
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
      getLocalCamels({
        ...localCamelFilters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = localCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `LocalCamels_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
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
      <SelectParticipantAndCamel type="localcamel" />
      <Card
        title={
          <CardTitle
            title={t("common:local_camel_card_title")}
            subTitle={`${t("common:local_camel_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={localCamelsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }>
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : localCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={localCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <LocalCamelFormModal />
    </Fragment>
  );
}

export default LocalCamel;
