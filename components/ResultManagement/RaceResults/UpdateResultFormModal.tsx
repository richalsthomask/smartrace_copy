import React from "react";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import UpdateResultForm from "./UpdateResultForm";

function UpdateResultFormModal({
  selectedRaceResult,
}: {
  selectedRaceResult: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:race_results_update_result_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <UpdateResultForm selectedRaceResult={selectedRaceResult} />
    </Modal>
  );
}

export default UpdateResultFormModal;
