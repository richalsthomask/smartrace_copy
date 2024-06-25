import { useRouter } from "next/router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";
import { tarsisParticipantTrainerListColumns } from "../../../lib/columns";
import PopConfirmModal from "../../PopConfirmModal";
import { DeleteTraisisParticipantTrainer } from "../../../store/slices/tarsisAppointmentSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import ParticipantTrainerSelector from "./ParticipantTrainerSelector";
import { Divider } from "antd";
import { getLocalizedStringByCode } from "../../../store/slices/commonSlice";

function ManageParticipantTrainer() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [recordToDelete, setRecordToDelete] = useState<any>(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [
    confirmParticipantTrainerDeleteModalVisible,
    setConfirmParticipantTrainerDeleteModalVisible,
  ] = useState(false);

  const {
    tarsisParticipantTrainerListFetchingStatus,
    tarsisParticipantTrainerList,
    TotalRecords,
  } = useSelector((state: any) => state.tarsisAppointment);
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const handleDelete = async (participantTrainer: any) => {
    setConfirmParticipantTrainerDeleteModalVisible(true);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_RGS_CFM_REG_CANCEL",
      }) as any
    );
    setRecordToDelete(participantTrainer?.Id);
  };

  const handleCofirmParticipantTrainerDelete = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      DeleteTraisisParticipantTrainer({ Id: recordToDelete }) as any
    );
    if (DeleteTraisisParticipantTrainer.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:tarsis_participant_trainer_delete_success"),
          type: "success",
        })
      );
      setConfirmParticipantTrainerDeleteModalVisible(false);
    }
    setBtnLoading(false);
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
    <div>
      <ParticipantTrainerSelector />
      <Divider />
      {tarsisParticipantTrainerListFetchingStatus === "loading" ? (
        <TableLoader />
      ) : tarsisParticipantTrainerList?.length < 1 ? (
        <NotFound description={t("common:no_tarsis_participant_trainer")} />
      ) : (
        <Table
          columns={tarsisParticipantTrainerListColumns(
            t,
            router?.locale,
            "SupportServices/ManageTarsisAppointment",
            handleDelete
          )}
          scroll={{ x: 1000 }}
          pagination={paginationConfig}
          rowKey={(row: any) => row?.Id}
          dataSource={tarsisParticipantTrainerList}
        />
      )}
      <PopConfirmModal
        open={confirmParticipantTrainerDeleteModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmParticipantTrainerDeleteModalVisible}
        onClick={() => {
          handleCofirmParticipantTrainerDelete();
        }}
        message={
          localizedStringByCode ||
          t("common:tarsis_participant_trainer_delete_confirm_text")
        }
      />
    </div>
  );
}

export default ManageParticipantTrainer;
