import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import { formModalNineToggler } from "../../../store/slices/commonSlice";
import ManageParticipantTrainer from "./ManageParticipantTrainer";

function ManageParticipantTrainerModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalNineVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:tarsis_modal_title_participant_trainer_list")}
      footer={false}
      open={formModalNineVisible}
      onCancel={() => {
        dispatch(formModalNineToggler(false));
      }}
      width={1000}
      destroyOnClose={true}
      maskClosable={false}>
      <ManageParticipantTrainer />
    </Modal>
  );
}

export default ManageParticipantTrainerModal;
