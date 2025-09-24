import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import SelfTrainingForm from "./SelfTrainingForm";
import { resetCamel } from "../../../store/slices/camelSlice";

function SelfTrainingFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:self_training_modal_title_add_self_train_camel")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
        dispatch(resetCamel());
      }}
      width={800}
      destroyOnClose={true}
      maskClosable={false}
    >
      <SelfTrainingForm />
    </Modal>
  );
}

export default SelfTrainingFormModal;
