import React from "react";
import Modal from "../../../components/CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalFiveToggler } from "../../../store/slices/commonSlice";
import ProofingConfigurationForm from "./ProofingConfigurationForm";

function ProofingConfigurationModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalFiveVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:proofing_configuration")}
      footer={false}
      open={formModalFiveVisible}
      onCancel={() => {
        dispatch(formModalFiveToggler(false));
      }}
      width={900}
      destroyOnClose={true}
      maskClosable={false}
    >
      <ProofingConfigurationForm />
    </Modal>
  );
}

export default ProofingConfigurationModal;
