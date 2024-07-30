import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";
import QualifiedMessageForm from "./QualifiedDisQualifiedMessageForm";
import DisqualifiedMessageForm from "./DisqualifiedDisQualifiedMessageForm";

function DisqualifiedageFormModal({
  selectedRoundId,
}: {
  selectedRoundId: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalThreeVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:race_send_dis_qualification_modal_title")}
      footer={false}
      open={formModalThreeVisible}
      onCancel={() => {
        dispatch(formModalThreeToggler(false));
      }}
      width={650}
      destroyOnClose={true}
      maskClosable={false}>
      <DisqualifiedMessageForm selectedRoundId={selectedRoundId} />
    </Modal>
  );
}

export default DisqualifiedageFormModal;
