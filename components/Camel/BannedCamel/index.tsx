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
import BannedCamelFormModal from "./BannedCamelFormModal";
import React, { Fragment, useEffect, useState } from "react";
import BannedCamelEditFormModal from "./BannedCamelEditFormModal";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import {
  bannedCamelsAdditionalColumns,
  bannedCamelsColumns,
} from "../../../lib/columns";
import {
  deleteBanTransaction,
  getBanTransactionById,
  getBannedCamels,
} from "../../../store/slices/bannedCamelSlice";
import {
  formModalTwoToggler,
  getBanTransactionReason,
} from "../../../store/slices/commonSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function BannedCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleBannedCamelIdClick = (id: any) => {
    dispatch(
      getBanTransactionById({
        banTransactionId: id,
      }) as any
    );
    dispatch(getBanTransactionReason({}) as any);
    dispatch(formModalTwoToggler(true));
  };

  const handleDeleteBannedCamel = async (id: any) => {
    const resultAction = await dispatch(
      deleteBanTransaction({ Id: id }) as any
    );
    if (deleteBanTransaction.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:banned_camel_delete_success"),
          type: "success",
        })
      );
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [columns, setColumns] = useState(
    bannedCamelsColumns(
      t,
      router?.locale,
      router?.pathname,
      handleBannedCamelIdClick,
      handleDeleteBannedCamel
    )
  );

  const {
    bannedCamels,
    fetchingStatus,
    TotalRecords,
    filters: bannedCamelFilters,
  } = useSelector((state: any) => state.bannedCamel);

  useEffect(() => {
    if (!_.isEmpty(bannedCamelFilters)) {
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
      getBannedCamels({
        ...bannedCamelFilters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = bannedCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `BannedCamels_${date}`, `Sheet`);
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
      <SelectParticipantAndCamel type="bannedcamel" />
      <Card
        title={
          <CardTitle
            title={t("common:banned_camel_card_title")}
            subTitle={`${t("common:banned_camel_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={bannedCamelsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }>
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : bannedCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={bannedCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <BannedCamelFormModal />
      <BannedCamelEditFormModal />
    </Fragment>
  );
}

export default BannedCamel;
