import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import Modal from "../../../components/CustomModal";
import AddVideoForm from "./AddVideoForm";

function AddVideoFormModal({ selectedVideo }: { selectedVideo: any }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:video_management_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={700}
      destroyOnClose
      maskClosable={false}
    >
      <AddVideoForm selectedVideo={selectedVideo} />
    </Modal>
  );
}

export default AddVideoFormModal;
