import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import QualifiedMessageForm from "./QualifiedDisQualifiedMessageForm";

function QualifiedageFormModal({ selectedRoundId }: { selectedRoundId: any }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:race_send_qualification_modal_title")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={650}
      destroyOnClose={true}
      maskClosable={false}>
      <QualifiedMessageForm selectedRoundId={selectedRoundId} />
    </Modal>
  );
}

export default QualifiedageFormModal;
