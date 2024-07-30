import React from "react";
import { formModalFiveToggler } from "../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import { resetCamel } from "../../../store/slices/camelSlice";
import BreedCheckForm from "./BreedCheckForm";

function BreedCheckFormModal({ setCurrentPage }: { setCurrentPage: any }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalFiveVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:breed_check_form_modal_title")}
      footer={false}
      open={formModalFiveVisible}
      onCancel={() => {
        dispatch(formModalFiveToggler(false));
        dispatch(resetCamel());
      }}
      width={950}
      destroyOnClose={true}
      maskClosable={false}
    >
      <BreedCheckForm setCurrentPage={setCurrentPage} />
    </Modal>
  );
}

export default BreedCheckFormModal;
