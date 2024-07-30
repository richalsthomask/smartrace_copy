import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import BreedCheckAppointmentAttendanceMarkForm from "./BreedCheckAppointmentAttendanceMarkForm";

function BreedCheckAppointmentAttendanceMarkFormModal({
  selectedAppointmentId,
}: {
  selectedAppointmentId: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t(
        "common:age_breed_check_appointment_attendance_mark_modal_title"
      )}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <BreedCheckAppointmentAttendanceMarkForm
        selectedAppointmentId={selectedAppointmentId}
      />
    </Modal>
  );
}

export default BreedCheckAppointmentAttendanceMarkFormModal;
