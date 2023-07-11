import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import BannedCamelEditForm from "./BannedCamelEditForm";
import { resetCamel } from "../../../store/slices/bannedCamelSlice";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";

function BannedCamelEditFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:banned_camel_modal_title_edit_camel_ban")}
      footer={false}
      visible={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
        dispatch(resetCamel());
      }}
      width={800}
      destroyOnClose
      maskClosable={false}
    >
      <BannedCamelEditForm />
    </Modal>
  );
}

export default BannedCamelEditFormModal;
