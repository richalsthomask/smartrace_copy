import moment from "moment";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import React, { Fragment, useEffect, useState } from "react";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import ExtraContent from "../../Camel/ExtraContent";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import {
  deleteBanTransaction,
  getBannedParticipants,
} from "../../../store/slices/bannedParticipantSlice";
import {
  bannedParticipantsAdditionalColumns,
  bannedParticipantsColumns,
} from "../../../lib/columns";
import BannedParticipantFormModal from "./BannedParticipantFormModal";
import _ from "lodash";
import FilterForm from "./FilterForm";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { getBanTransactionById } from "../../../store/slices/bannedCamelSlice";
import {
  formModalTwoToggler,
  getBanTransactionReason,
} from "../../../store/slices/commonSlice";
import BannedParticipantEditFormModal from "./BannedParticipantEditFormModal";

function BannedParticipants() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleEditBannedParticipant = (bannedParticipant: any) => {
    dispatch(
      getBanTransactionById({
        banTransactionId: bannedParticipant?.Id,
      }) as any
    );
    dispatch(getBanTransactionReason({}) as any);
    dispatch(formModalTwoToggler(true));
  };

  const handleDeleteBannedParticipant = async (bannedParticipant: any) => {
    const resultAction = await dispatch(
      deleteBanTransaction({ Id: bannedParticipant?.Id }) as any
    );
    if (deleteBanTransaction.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:banned_participant_delete_success"),
          type: "success",
        })
      );
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [columns, setColumns] = useState(
    bannedParticipantsColumns(
      t,
      router?.locale,
      router?.pathname,
      handleEditBannedParticipant,
      handleDeleteBannedParticipant
    )
  );

  const {
    bannedParticipants,
    fetchingStatus,
    TotalRecords,
    filters: bannedParticipantFilters,
  } = useSelector((state: any) => state.bannedParticipant);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");

    const filteredData = bannedParticipants.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `BannedParticipants_${date}`, `Sheet`);
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getBannedParticipants({
        ...bannedParticipantFilters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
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
      <FilterForm />
      <Card
        title={
          <CardTitle
            title={t("common:banned_participant_card_title")}
            subTitle={`${t("common:banned_participant_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={bannedParticipantsAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={false}
          />
        }>
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : bannedParticipants?.length < 1 ? (
          <NotFound description={t("common:no_participants_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={bannedParticipants}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
        <BannedParticipantFormModal />
        <BannedParticipantEditFormModal />
      </Card>
    </Fragment>
  );
}

export default BannedParticipants;
