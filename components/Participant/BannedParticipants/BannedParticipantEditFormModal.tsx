import React from "react";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import BannedParticipantEditForm from "./BannedParticipantEditForm";

function BannedParticipantEditFormModal({
  fetchData,
}: {
  fetchData: () => void;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:banned_participant_modal_title_edit_participant_ban")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={800}
      destroyOnClose={true}
      maskClosable={false}
    >
      <BannedParticipantEditForm fetchData={fetchData} />
    </Modal>
  );
}

export default BannedParticipantEditFormModal;
