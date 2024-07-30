import React from "react";
import Modal from "../../CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import HoldUnholdAgeCheckForm from "./HoldUnholdAgeCheckForm";
import { formModalFourToggler } from "../../../store/slices/commonSlice";
import SendPendingAgeCheckMessageForm from "./SendPendingAgeCheckMessageForm";

function SendPendingAgeCheckMessageFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalFourVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:age_breed_check_send_pending_message_modal_title")}
      footer={false}
      open={formModalFourVisible}
      onCancel={() => {
        dispatch(formModalFourToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <SendPendingAgeCheckMessageForm />
    </Modal>
  );
}

export default SendPendingAgeCheckMessageFormModal;
