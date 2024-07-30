import React from "react";
import Modal from "../../CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalFourToggler } from "../../../store/slices/commonSlice";
import SendPendingBreedCheckMessageForm from "./SendPendingBreedCheckMessageForm";

function SendPendingBreedCheckMessageFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalFourVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:breed_check_send_pending_message_modal_title")}
      footer={false}
      open={formModalFourVisible}
      onCancel={() => {
        dispatch(formModalFourToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <SendPendingBreedCheckMessageForm />
    </Modal>
  );
}

export default SendPendingBreedCheckMessageFormModal;
