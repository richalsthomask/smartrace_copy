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
  roundViewMode,
}: {
  setCurrentPage: any;
  selectedRace: any;
  roundViewMode: any;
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
      title={
        roundViewMode
          ? t("common:events_management_view_round_form_modal_title")
          : t("common:events_management_add_edit_round_form_modal_title")
      }
      footer={false}
      open={formModalThreeVisible}
      onCancel={() => {
        dispatch(formModalThreeToggler(false));
      }}
      width={850}
      destroyOnClose={true}
      maskClosable={false}
    >
      <AddRoundForm
        setCurrentPage={setCurrentPage}
        selectedRace={selectedRace}
        roundViewMode={roundViewMode}
      />
    </Modal>
  );
}

export default AddRoundFormModal;
