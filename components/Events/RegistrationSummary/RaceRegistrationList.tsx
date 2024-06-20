import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  raceRegistrationAdditionalColumns,
  raceRegistrationColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../../components/CustomTable";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import Buttons from "../../Buttons";
import {
  formModalToggler,
  getLocalizedStringByCode,
} from "../../../store/slices/commonSlice";
import {
  getRaceRegistrationList,
  unRegisterRace,
} from "../../../store/slices/raceRegistrationSlice";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import PopConfirmModal from "../../PopConfirmModal";

function RaceRegistrationList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  selectedRoundId,
  selectedRaceId,
  selectedEventId,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  selectedRoundId: any;
  selectedRaceId: any;
  selectedEventId: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { raceRegistrations, fetchingStatus, TotalRecords, filters } =
    useSelector((state: any) => state.raceRegistrations);

  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [
    confirmRaceUnRegistrationModalVisible,
    setConfirmRaceUnRegistrationModalVisible,
  ] = useState(false);

  const handleUnRegistration = async (camel: any) => {
    setConfirmRaceUnRegistrationModalVisible(true);
    setRecordToDelete(camel?.Id);
  };

  const handleConfirmRaceUnRegistration = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      unRegisterRace({
        camelId: recordToDelete,
        roundId: selectedRoundId,
      }) as any
    );
    if (unRegisterRace.fulfilled.match(resultAction)) {
      const messageCode =
        resultAction?.payload?.data == -1
          ? "SMR_RCS_REG_MSG_RESULT_EXIST"
          : resultAction?.payload?.data == 0
          ? "SMR_RCS_REG_MSG_UNREG_FAILED"
          : "SMR_RCS_REG_MSG_UNREG_SUCCESS";
      const message = await dispatch(
        getLocalizedStringByCode({ resourceCode: messageCode }) as any
      );
      dispatch(
        createNotification({
          message:
            message?.payload?.data ||
            t("common:race_registration_successfully"),
          type:
            messageCode === "SMR_RCS_REG_MSG_UNREG_SUCCESS"
              ? "success"
              : messageCode === "SMR_RCS_REG_MSG_UNREG_FAILED"
              ? "error"
              : "warning",
        })
      );
      setConfirmRaceUnRegistrationModalVisible(false);
    }
    setBtnLoading(false);
  };

  const [columns, setColumns] = useState(
    raceRegistrationColumns(
      t,
      router?.locale,
      router?.pathname,
      handleUnRegistration
    )
  );

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = raceRegistrations.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `RaceRegistrations_${date}`, `Sheet`);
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
      getRaceRegistrationList({
        ...filters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  return (
    <Fragment>
      <Card
        title={
          <CardTitle
            title={t("common:race_registrations_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={raceRegistrationAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={
              useCreateEditDeleteAccess(
                _.trimStart(router.pathname, "/"),
                "Create"
              ) &&
              selectedRoundId &&
              selectedEventId &&
              selectedRaceId ? (
                <Buttons.Button
                  onClick={() => {
                    dispatch(formModalToggler(true));
                  }}>
                  {t("common:btn_text_quick_registration")}
                </Buttons.Button>
              ) : null
            }
          />
        }>
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : raceRegistrations?.length < 1 ? (
          <NotFound description={t("common:no_race_registrations")} />
        ) : (
          <Table
            columns={columns}
            dataSource={raceRegistrations}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <PopConfirmModal
        open={confirmRaceUnRegistrationModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmRaceUnRegistrationModalVisible}
        onClick={() => {
          handleConfirmRaceUnRegistration();
        }}
        message={t("common:regisration_summary_un_register_confirm_text")}
      />
    </Fragment>
  );
}

export default RaceRegistrationList;
