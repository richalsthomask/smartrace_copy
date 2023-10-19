import React from "react";
import Modal from "../../CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";
import HoldUnholdBreedCheckForm from "./HoldUnholdBreedCheckForm";

function HoldUnholdBreedCheckFormModal({
  selectedAgeBreedCheckId,
  setFetchDataNow,
}: {
  selectedAgeBreedCheckId: any;
  setFetchDataNow: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalThreeVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:age_breed_check_holdunhold_modal_title", {
        type: "Breed",
        IsBlocked:
          selectedAgeBreedCheckId?.HoldResult === "True" ? "Hold" : "Un Hold",
      })}
      footer={false}
      open={formModalThreeVisible}
      onCancel={() => {
        dispatch(formModalThreeToggler(false));
      }}
      width={900}
      destroyOnClose
      maskClosable={false}
    >
      <HoldUnholdBreedCheckForm
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
    </Modal>
  );
}

export default HoldUnholdBreedCheckFormModal;
