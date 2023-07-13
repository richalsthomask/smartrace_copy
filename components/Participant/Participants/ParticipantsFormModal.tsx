import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import ParticipantForm from "./ParticipantForm";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { resetParticipant } from "../../../store/slices/participantSlice";
import {
  getCountryList,
  getLocaionType,
  formModalToggler,
  getParticipantType,
  getParticipantStatus,
} from "../../../store/slices/commonSlice";

function ParticipantsFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  console.log("formModalVisible", formModalVisible);

  useEffect(() => {
    dispatch(getCountryList({}) as any);
    dispatch(getLocaionType({}) as any);
    dispatch(getParticipantType({}) as any);
    dispatch(getParticipantStatus({}) as any);
  }, [dispatch]);

  return (
    <Modal
      title={t("common:participant_modal_title_add_participant")}
      footer={false}
      visible={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
        dispatch(resetParticipant());
      }}
      width={800}
      destroyOnClose
      maskClosable={false}
    >
      <ParticipantForm />
    </Modal>
  );
}

export default ParticipantsFormModal;
