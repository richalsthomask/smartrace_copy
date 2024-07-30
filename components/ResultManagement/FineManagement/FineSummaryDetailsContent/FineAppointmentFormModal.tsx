import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../../components/CustomModal";
import FineAppointmentForm from "./FineAppointmentForm";
import { formModalToggler } from "../../../../store/slices/commonSlice";

function FineAppointmentFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:fine_detail_appointment_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={550}
      destroyOnClose={true}
      maskClosable={false}
    >
      <FineAppointmentForm />
    </Modal>
  );
}

export default FineAppointmentFormModal;
