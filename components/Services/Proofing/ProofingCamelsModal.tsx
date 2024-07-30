import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import { formModalFourToggler } from "../../../store/slices/commonSlice";
import ProofingCamelsList from "./ProofingCamelsList";

function ProofingCamelsModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalFourVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:proofing_camels_list")}
      footer={false}
      open={formModalFourVisible}
      onCancel={() => {
        dispatch(formModalFourToggler(false));
      }}
      width={900}
      destroyOnClose={true}
      maskClosable={false}
    >
      <ProofingCamelsList />
    </Modal>
  );
}

export default ProofingCamelsModal;
