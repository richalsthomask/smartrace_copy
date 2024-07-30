import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalTwoToggler,
  getCamelCategory,
  getCamelGender,
} from "../../../store/slices/commonSlice";
import RoundTemplateEditForm from "./RoundTemplateEditForm";
import Modal from "../../../components/CustomModal";

function RoundTemplateEditFormModal({
  selectedTemplateId,
}: {
  selectedTemplateId: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  useEffect(() => {
    dispatch(getCamelCategory({}) as any);
    dispatch(getCamelGender({}) as any);
  }, []);

  return (
    <Modal
      title={t("common:rounds_round_template_edit")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={650}
      destroyOnClose={true}
      maskClosable={false}
    >
      <RoundTemplateEditForm selectedTemplateId={selectedTemplateId} />
    </Modal>
  );
}

export default RoundTemplateEditFormModal;
