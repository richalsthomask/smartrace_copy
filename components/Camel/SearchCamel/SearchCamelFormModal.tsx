import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import SearchCamelForm from "./SearchCamelForm";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { resetCamel } from "../../../store/slices/camelSlice";

function SearchCamelFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);
  const { camel } = useSelector((state: any) => state.camel);
  return (
    <Modal
      title={
        camel
          ? t("common:search_camels_modal_title_camel_details")
          : t("common:search_camels_modal_title_add_camel")
      }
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
      <SearchCamelForm />
    </Modal>
  );
}

export default SearchCamelFormModal;
