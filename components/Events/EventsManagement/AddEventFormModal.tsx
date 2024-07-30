import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalToggler,
  getEventStatus,
  getEventType,
} from "../../../store/slices/commonSlice";
import AddEventForm from "./AddEventForm";
import Modal from "../../../components/CustomModal";

function AddEventFormModal({ setCurrentPage }: { setCurrentPage: any }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  useEffect(() => {
    dispatch(getEventType({}) as any);
    dispatch(getEventStatus({}) as any);
  }, []);

  return (
    <Modal
      title={t("common:events_management_add_edit_event_form_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={750}
      destroyOnClose={true}
      maskClosable={false}
    >
      <AddEventForm setCurrentPage={setCurrentPage} />
    </Modal>
  );
}

export default AddEventFormModal;
