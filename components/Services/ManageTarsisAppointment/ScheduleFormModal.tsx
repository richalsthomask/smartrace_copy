import React, { useEffect } from "react";
import ScheduleForm from "./ScheduleForm";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalTwoToggler,
  getCamelAgeList,
} from "../../../store/slices/commonSlice";
import {
  getTarsisLocations,
  resetTarsisSchedule,
} from "../../../store/slices/tarsisAppointmentSlice";

function ScheduleFormModal({
  selectedTarsisStatusName,
}: {
  selectedTarsisStatusName: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);
  const { tarsisSchedule } = useSelector(
    (state: any) => state.tarsisAppointment
  );

  useEffect(() => {
    dispatch(getTarsisLocations({}) as any);
    dispatch(getCamelAgeList({}) as any);
  }, [dispatch]);

  return (
    <Modal
      title={
        tarsisSchedule
          ? t("common:tarsis_manage_schedule_modal_title_update_schedule")
          : t("common:tarsis_manage_schedule_modal_title_new_schedule")
      }
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
        dispatch(resetTarsisSchedule());
      }}
      width={500}
      destroyOnClose={true}
      maskClosable={false}
    >
      <ScheduleForm selectedTarsisStatusName={selectedTarsisStatusName} />
    </Modal>
  );
}

export default ScheduleFormModal;
