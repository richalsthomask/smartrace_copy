import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import Modal from "../../CustomModal";
import AgeCheckAppointmentForm from "./AgeCheckAppointmentForm";
import { useRouter } from "next/router";

function AgeCheckAppointmentFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale } = useRouter();

  const { formModalVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:age_breed_check_appointment_modal_title", {
        type: locale === "ar" ? "عمر" : "Age",
      })}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <AgeCheckAppointmentForm />
    </Modal>
  );
}

export default AgeCheckAppointmentFormModal;
