import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import { formModalToggler } from "../../../store/slices/commonSlice";
import CancelAgeCheckForm from "./CancelAgeCheckForm";

function CancelAgeCheckFormModal({
  selectedAgeBreedCheckId,
}: {
  selectedAgeBreedCheckId: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:age_breed_check_cancel_modal_title", {
        type: "Age",
      })}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={900}
      destroyOnClose
      maskClosable={false}
    >
      <CancelAgeCheckForm selectedAgeBreedCheckId={selectedAgeBreedCheckId} />
    </Modal>
  );
}

export default CancelAgeCheckFormModal;
