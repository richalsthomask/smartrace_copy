import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import BlockUnblockBreedCheckForm from "./BlockUnblockBreedCheckForm";

function BlockUnblockBreedCheckFormModal({
  selectedAgeBreedCheckId,
  setFetchDataNow,
}: {
  selectedAgeBreedCheckId: any;
  setFetchDataNow: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:age_breed_check_blockunblock_modal_title", {
        type: "Breed",
        IsBlocked:
          selectedAgeBreedCheckId?.IsBlocked === "True" ? "Block" : "Un Block",
      })}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={900}
      destroyOnClose
      maskClosable={false}
    >
      <BlockUnblockBreedCheckForm
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
    </Modal>
  );
}

export default BlockUnblockBreedCheckFormModal;
