import React from "react";
import Modal from "../../CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import HoldUnholdAgeCheckForm from "./HoldUnholdAgeCheckForm";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";

function HoldUnholdAgeCheckFormModal({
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
        type: "Age",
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
      <HoldUnholdAgeCheckForm
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
    </Modal>
  );
}

export default HoldUnholdAgeCheckFormModal;
