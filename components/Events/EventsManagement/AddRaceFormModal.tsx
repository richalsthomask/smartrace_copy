import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import AddRaceForm from "./AddRaceForm";
import {
  formModalTwoToggler,
  getCamelAgeList,
  getRaceCategory,
  getRaceTiming,
  getRaceTrackList,
} from "../../../store/slices/commonSlice";
import Modal from "../../../components/CustomModal";

function AddRaceFormModal({
  setCurrentPage,
  selectedEvent,
  raceViewMode,
}: {
  setCurrentPage: any;
  selectedEvent: any;
  raceViewMode: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  useEffect(() => {
    dispatch(getCamelAgeList({}) as any);
    dispatch(getRaceTrackList({}) as any);
    dispatch(getRaceCategory({}) as any);
    dispatch(getRaceTiming({}) as any);
  }, []);

  return (
    <Modal
      title={
        raceViewMode
          ? t("common:events_management_view_race_form_modal_title")
          : t("common:events_management_add_edit_race_form_modal_title")
      }
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={850}
      destroyOnClose={true}
      maskClosable={false}
    >
      <AddRaceForm
        raceViewMode={raceViewMode}
        setCurrentPage={setCurrentPage}
        selectedEvent={selectedEvent}
      />
    </Modal>
  );
}

export default AddRaceFormModal;
