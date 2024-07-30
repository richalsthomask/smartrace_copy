import React from "react";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import CreateFineForm from "./CreateFineForm";

function CreateFineFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:fine_create_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={900}
      destroyOnClose={true}
      maskClosable={false}
    >
      <CreateFineForm />
    </Modal>
  );
}

export default CreateFineFormModal;
