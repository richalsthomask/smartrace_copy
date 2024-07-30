import React from "react";
import Modal from "../../CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalSevenToggler } from "../../../store/slices/commonSlice";
import TransferRequestConfigurationForm from "./TransferRequestConfigurationForm";

function TransferRequestConfigurationModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalSevenVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:transfer_request_configuration")}
      footer={false}
      open={formModalSevenVisible}
      onCancel={() => {
        dispatch(formModalSevenToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <TransferRequestConfigurationForm />
    </Modal>
  );
}

export default TransferRequestConfigurationModal;
