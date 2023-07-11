import React from "react";
import { useTranslation } from "react-i18next";
import BannedCamelForm from "./BannedCamelForm";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { resetCamel } from "../../../store/slices/camelSlice";

function BannedCamelFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  console.log("formModalVisible", formModalVisible);
  return (
    <Modal
      title={t("common:banned_camel_modal_title_add_camel_ban")}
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
      <BannedCamelForm />
    </Modal>
  );
}

export default BannedCamelFormModal;
