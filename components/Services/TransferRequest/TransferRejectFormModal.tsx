import React from "react";
import Modal from "../../../components/CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalElevenToggler,
  formModalSixToggler,
} from "../../../store/slices/commonSlice";
import TransferVerifyForm from "./TransferVerifyForm";
import TransferRejectForm from "./TransferRejectForm";

function TransferRejectFormModal({
  selectedTransferRequestId,
  fetchData,
}: {
  selectedTransferRequestId: any;
  fetchData: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalElevenVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:transfer_request_reject")}
      footer={false}
      open={formModalElevenVisible}
      onCancel={() => {
        dispatch(formModalElevenToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <TransferRejectForm
        selectedTransferRequestId={selectedTransferRequestId}
        fetchData={fetchData}
      />
    </Modal>
  );
}

export default TransferRejectFormModal;
