import React from "react";
import QualificationForm from "./QualificationForm";
import Modal from "../../../components/CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { resetCamel } from "../../../store/slices/camelSlice";

function QualificationFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:qualification_modal_title_add_qualification")}
      footer={false}
      visible={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
        dispatch(resetCamel());
      }}
      width={800}
      destroyOnClose
      maskClosable={false}
    >
      <QualificationForm />
    </Modal>
  );
}

export default QualificationFormModal;
