import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalThreeToggler,
  getCamelCategory,
  getCamelGender,
} from "../../../store/slices/commonSlice";
import AddRoundForm from "./AddRoundForm";
import Modal from "../../../components/CustomModal";

function AddRoundFormModal({
  setCurrentPage,
  selectedRace,
}: {
  setCurrentPage: any;
  selectedRace: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalThreeVisible } = useSelector((state: any) => state.common);

  useEffect(() => {
    dispatch(getCamelCategory({}) as any);
    dispatch(getCamelGender({}) as any);
  }, []);

  return (
    <Modal
      title={t("common:events_management_add_edit_round_form_modal_title")}
      footer={false}
      open={formModalThreeVisible}
      onCancel={() => {
        dispatch(formModalThreeToggler(false));
      }}
      width={850}
      destroyOnClose
      maskClosable={false}
    >
      <AddRoundForm
        setCurrentPage={setCurrentPage}
        selectedRace={selectedRace}
      />
    </Modal>
  );
}

export default AddRoundFormModal;
