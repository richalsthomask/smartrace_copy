import React from "react";
import SwapRegistrationForm from "./SwapRegistrationForm";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { resetRegistrationByNeckNumber } from "../../../store/slices/raceResultSlice";

function SwapRegistrationFormModal({
  selectedRound,
  selectedEventId,
  selectedRaceId,
}: {
  selectedRound: any;
  selectedEventId: any;
  selectedRaceId: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:race_results_swap_registration_modal_title")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
        dispatch(resetRegistrationByNeckNumber());
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <SwapRegistrationForm
        selectedRound={selectedRound}
        selectedEventId={selectedEventId}
        selectedRaceId={selectedRaceId}
      />
    </Modal>
  );
}

export default SwapRegistrationFormModal;
