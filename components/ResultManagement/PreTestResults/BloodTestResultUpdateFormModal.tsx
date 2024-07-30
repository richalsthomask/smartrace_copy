import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import BloodTestResultUpdateForm from "./BloodTestResultUpdateForm";

function BloodTestResultUpdateFormModal({
  selectedPreTestResult,
}: {
  selectedPreTestResult: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:lab_results_blood_test_result_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}>
      <BloodTestResultUpdateForm
        selectedPreTestResult={selectedPreTestResult}
      />
    </Modal>
  );
}

export default BloodTestResultUpdateFormModal;
