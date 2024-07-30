import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import Modal from "../../CustomModal";
import BreedCheckAppointmentForm from "./BreedCheckAppointmentForm";
import { useRouter } from "next/router";

function BreedCheckAppointmentFormModal() {
  const { t } = useTranslation();
  const { locale } = useRouter();
  const dispatch = useDispatch();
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
      <BreedCheckAppointmentForm />
    </Modal>
  );
}

export default BreedCheckAppointmentFormModal;
