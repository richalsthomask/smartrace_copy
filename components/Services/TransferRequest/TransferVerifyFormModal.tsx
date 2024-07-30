import React from "react";
import Modal from "../../../components/CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalSixToggler } from "../../../store/slices/commonSlice";
import TransferVerifyForm from "./TransferVerifyForm";

function TransferVerifyFormModal({
  selectedTransferRequestId,
}: {
  selectedTransferRequestId: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalSixVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:transfer_request_verify")}
      footer={false}
      open={formModalSixVisible}
      onCancel={() => {
        dispatch(formModalSixToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <TransferVerifyForm
        selectedTransferRequestId={selectedTransferRequestId}
      />
    </Modal>
  );
}

export default TransferVerifyFormModal;
