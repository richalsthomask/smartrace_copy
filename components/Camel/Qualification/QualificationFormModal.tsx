import React from "react";
import { useTranslation } from "react-i18next";
import QualificationForm from "./QualificationForm";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { resetCamel } from "../../../store/slices/camelSlice";
import { formModalToggler } from "../../../store/slices/commonSlice";

function QualificationFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:qualification_modal_title_add_qualification")}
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
      <QualificationForm />
    </Modal>
  );
}

export default QualificationFormModal;
