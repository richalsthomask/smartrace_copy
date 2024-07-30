import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import Modal from "../../../components/CustomModal";
import ManageSchedule from "./ManageSchedule";

function ManageScheduleModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:tarsis_modal_title_manage_schedule")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={1000}
      destroyOnClose={true}
      maskClosable={false}
    >
      <ManageSchedule />
    </Modal>
  );
}

export default ManageScheduleModal;
