import React from "react";
import AddNewsForm from "./AddNewsForm";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import Modal from "../../../components/CustomModal";

function AddNewsFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:news_management_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={800}
      destroyOnClose={true}
      maskClosable={false}
    >
      <AddNewsForm />
    </Modal>
  );
}

export default AddNewsFormModal;
