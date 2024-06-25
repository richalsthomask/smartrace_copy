import _ from "lodash";
import moment from "moment";
import Buttons from "../../Buttons";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import CountContent from "../CountContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import { ExtraContentContainer } from "../style";
import ExtraContent from "../../Camel/ExtraContent";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import React, { Fragment, useEffect, useState } from "react";
import { exportTableToExcel } from "../../../lib/exportUtils";
import {
  getParticipantTrainerList,
  getTarsisList,
  updateAbudhabiChip,
  updateSkippedAppointments,
} from "../../../store/slices/tarsisAppointmentSlice";
import {
  tarsisAppointmensAdditionalColumns,
  tarsisAppointmensColumns,
} from "../../../lib/columns";
import {
  formModalEightToggler,
  formModalNineToggler,
  formModalThreeToggler,
  formModalToggler,
  getLocalizedStringByCode,
} from "../../../store/slices/commonSlice";
import ManageScheduleModal from "./ManageScheduleModal";
import ScheduleFormModal from "./ScheduleFormModal";
import UpdateLocationFormModal from "./UpdateLocationFormModal";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import PopConfirmModal from "../../PopConfirmModal";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import ADInvoiceUpdateFormModal from "./ADInvoiceUpdateFormModal";
import ManageParticipantTrainerModal from "./ManageParticipantTrainerModal";

function ManageTarsisAppointment({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  selectedTarsisStatusName,
  setSelectedTarsisStatusName,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  selectedTarsisStatusName: number;
  setSelectedTarsisStatusName: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [
    confirmSkippedTarsisAppointmentModalVisible,
    setConfirmSkippedTarsisAppointmentModalVisible,
  ] = useState(false);
  const [confirmADChipUpdateModalVisible, setConfirmADChipUpdateModalVisible] =
    useState(false);

  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const handleSkippedTarsisAppointment = async (result: any) => {
    setConfirmSkippedTarsisAppointmentModalVisible(true);
    setRecordToDelete(result?.Id);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_CMN_CFM_STATUS_UPDATE",
      }) as any
    );
  };

  const handleADChipUpdate = async (result: any) => {
    setConfirmADChipUpdateModalVisible(true);
    setRecordToDelete(result?.Id);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_CMN_CFM_STATUS_UPDATE",
      }) as any
    );
  };

  const handleADInvoiceUpdate = async (result: any) => {
    dispatch(formModalEightToggler(true));
    setRecordToDelete(result?.Id);
  };

  const handleConfirmSkippedTarsisAppointment = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      updateSkippedAppointments({ CamelDetailsId: recordToDelete }) as any
    );
    if (updateSkippedAppointments.fulfilled.match(resultAction)) {
      setConfirmSkippedTarsisAppointmentModalVisible(false);
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:tarsis_appointment_skipped_tarsis_appointment_success"),
          type: "success",
        })
      );
    }
    setBtnLoading(false);
  };

  const handleConfirmADChipUpdate = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      updateAbudhabiChip({ CamelDetailsId: recordToDelete }) as any
    );
    if (updateAbudhabiChip.fulfilled.match(resultAction)) {
      setConfirmADChipUpdateModalVisible(false);
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:tarsis_appointment_skipped_tarsis_appointment_success"),
          type: "success",
        })
      );
    }
    setBtnLoading(false);
  };

  const [columns, setColumns] = useState(
    tarsisAppointmensColumns(
      t,
      router?.locale,
      "SupportServices/ManageTarsisAppointment",
      handleSkippedTarsisAppointment,
      handleADChipUpdate,
      handleADInvoiceUpdate
    )
  );

  const {
    TotalRecords,
    fetchingStatus,
    tarsisAppointments,
    tarsisDashboardCounts,
    tarsisDashboardCountsFetchingStatus,
  } = useSelector((state: any) => state.tarsisAppointment);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = tarsisAppointments.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `TarseesAppointments_${date}`, `Sheet`);
  };

  useEffect(() => {
    if (selectedTarsisStatusName) {
      fetchData();
    }
  }, [currentPage, pageSize]);

  console.log("current page: ", currentPage);
  console.log("current pageSize: ", pageSize);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getTarsisList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        status: selectedTarsisStatusName,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    console.log("pagination: ", pagination);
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
      {useCreateEditDeleteAccess(
        _.trimStart("SupportServices/ManageTarsisAppointment", "/"),
        "View"
      ) ? (
        <CountContent
          items={tarsisDashboardCounts?.DashboardCounts}
          selectedCountItem={selectedTarsisStatusName}
          setSelectedCountItem={setSelectedTarsisStatusName}
          countType="tarsis"
          loading={tarsisDashboardCountsFetchingStatus === "loading"}
        />
      ) : null}
      <ExtraContentContainer>
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={tarsisAppointmensAdditionalColumns(
            t,
            router?.locale
          )}
          additionalButtons={
            <Fragment>
              {useCreateEditDeleteAccess(
                _.trimStart("SupportServices/ManageTarsisAppointment", "/"),
                "Create"
              ) ||
              useCreateEditDeleteAccess(
                _.trimStart("SupportServices/ManageTarsisAppointment", "/"),
                "Edit"
              ) ? (
                <Buttons.Button
                  filled={false}
                  onClick={() => dispatch(formModalToggler(true))}>
                  {t("common:btn_text_manage_schedule")}
                </Buttons.Button>
              ) : null}
              {useCreateEditDeleteAccess(
                _.trimStart("SupportServices/ManageTarsisAppointment", "/"),
                "Create"
              ) ||
              useCreateEditDeleteAccess(
                _.trimStart("SupportServices/ManageTarsisAppointment", "/"),
                "Edit"
              ) ? (
                <Buttons.Button
                  filled={false}
                  onClick={() => dispatch(formModalThreeToggler(true))}>
                  {t("common:btn_text_update_location")}
                </Buttons.Button>
              ) : null}
              {useCreateEditDeleteAccess(
                _.trimStart("SupportServices/ManageTarsisAppointment", "/"),
                "Create"
              ) ||
              useCreateEditDeleteAccess(
                _.trimStart("SupportServices/ManageTarsisAppointment", "/"),
                "Edit"
              ) ? (
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    dispatch(formModalNineToggler(true));
                    dispatch(
                      getParticipantTrainerList({
                        beginIndex: 0,
                        endIndex: 9,
                      }) as any
                    );
                  }}>
                  {t("common:btn_text_manage_participant_trainer")}
                </Buttons.Button>
              ) : null}
            </Fragment>
          }
        />
      </ExtraContentContainer>
      {fetchingStatus === "loading" ? (
        <TableLoader />
      ) : tarsisAppointments?.length < 1 ? (
        <NotFound description={t("common:no_tarsis_appointments")} />
      ) : (
        <Table
          columns={columns}
          scroll={{ x: 1000 }}
          pagination={paginationConfig}
          rowKey={(row: any) => row?.Id}
          dataSource={tarsisAppointments}
          currentPage={currentPage}
          onChange={handleTableChange}
        />
      )}
      <ManageScheduleModal />
      <ADInvoiceUpdateFormModal cameldetailsId={recordToDelete} />
      <ScheduleFormModal selectedTarsisStatusName={selectedTarsisStatusName} />
      <UpdateLocationFormModal />
      <ManageParticipantTrainerModal />
      <PopConfirmModal
        open={confirmSkippedTarsisAppointmentModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmSkippedTarsisAppointmentModalVisible}
        onClick={() => {
          handleConfirmSkippedTarsisAppointment();
        }}
        message={
          localizedStringByCode ||
          t("common:tarsis_appointment_skipped_appointment_confirm_text")
        }
      />
      <PopConfirmModal
        open={confirmADChipUpdateModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmADChipUpdateModalVisible}
        onClick={() => {
          handleConfirmADChipUpdate();
        }}
        message={
          localizedStringByCode ||
          t("common:tarsis_appointment_ad_chip_update_confirm_text")
        }
      />
    </Fragment>
  );
}

export default ManageTarsisAppointment;
