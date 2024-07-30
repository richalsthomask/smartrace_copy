import React from "react";
import LocalCamelForm from "./LocalCamelForm";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { resetCamel } from "../../../store/slices/camelSlice";
import { formModalToggler } from "../../../store/slices/commonSlice";

function LocalCamelFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:local_camel_modal_title_add_local_camel")}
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
      <LocalCamelForm />
    </Modal>
  );
}

export default LocalCamelFormModal;
