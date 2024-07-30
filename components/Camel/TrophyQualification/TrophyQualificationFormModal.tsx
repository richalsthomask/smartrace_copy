import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { resetCamel } from "../../../store/slices/camelSlice";
import TrophyQualificationForm from "./TrophyQualificationForm";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { getEventsListForRace } from "../../../store/slices/eventsSlice";

function TrophyQualificationFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  useEffect(() => {
    dispatch(getEventsListForRace({}) as any);
  }, [dispatch]);

  return (
    <Modal
      title={t(
        "common:trophy_qualification_modal_title_add_new_trophy_qualification_camel"
      )}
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
      <TrophyQualificationForm />
    </Modal>
  );
}

export default TrophyQualificationFormModal;
