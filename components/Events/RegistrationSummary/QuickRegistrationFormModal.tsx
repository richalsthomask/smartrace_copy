import React from "react";
import Modal from "../../../components/CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import QuickRegistrationForm from "./QuickRegistrationForm";

function QuickRegistrationFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:race_quick_registration_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={650}
      destroyOnClose
      maskClosable={false}
    >
      <QuickRegistrationForm />
    </Modal>
  );
}

export default QuickRegistrationFormModal;
