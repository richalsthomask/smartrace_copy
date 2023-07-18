import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import BannedParticipantForm from "./BannedParticipantForm";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { resetParticipant } from "../../../store/slices/participantSlice";

function BannedParticipantFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  console.log("formModalVisible", formModalVisible);
  return (
    <Modal
      title={t("common:banned_participant_modal_title_add_participant_ban")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
        dispatch(resetParticipant());
      }}
      width={800}
      destroyOnClose
      maskClosable={false}
    >
      <BannedParticipantForm />
    </Modal>
  );
}

export default BannedParticipantFormModal;
