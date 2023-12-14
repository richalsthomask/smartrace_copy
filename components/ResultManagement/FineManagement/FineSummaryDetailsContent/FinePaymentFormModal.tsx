import React from "react";
import FinePaymentForm from "./FinePaymentForm";
import Modal from "../../../../components/CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalTwoToggler } from "../../../../store/slices/commonSlice";

function FinePaymentFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);
  console.log("formModalTwoVisible", formModalTwoVisible);
  return (
    <Modal
      title={t("common:fine_detail_new_appointment_modal_title")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={550}
      destroyOnClose
      maskClosable={false}
    >
      <FinePaymentForm />
    </Modal>
  );
}

export default FinePaymentFormModal;
