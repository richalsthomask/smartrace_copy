import React from "react";
import UrineTestResultUpdateForm from "./UrineTestResultUpdateForm";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import Modal from "../../../components/CustomModal";

function UrineTestResultUpdateFormModal({
  selectedLabResult,
}: {
  selectedLabResult: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:lab_results_urine_test_result_modal_title")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <UrineTestResultUpdateForm selectedLabResult={selectedLabResult} />
    </Modal>
  );
}

export default UrineTestResultUpdateFormModal;
