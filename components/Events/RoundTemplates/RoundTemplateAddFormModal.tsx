import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalToggler,
  getCamelCategory,
  getCamelGender,
} from "../../../store/slices/commonSlice";
import Modal from "../../../components/CustomModal";
import RoundTemplateAddForm from "./RoundTemplateAddForm";

function RoundTemplateAddFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  useEffect(() => {
    dispatch(getCamelCategory({}) as any);
    dispatch(getCamelGender({}) as any);
  }, []);

  return (
    <Modal
      title={t("common:rounds_round_template_add")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={650}
      destroyOnClose={true}
      maskClosable={false}
    >
      <RoundTemplateAddForm />
    </Modal>
  );
}

export default RoundTemplateAddFormModal;
