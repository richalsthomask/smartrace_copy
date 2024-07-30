import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import UpdateStatusForm from "./UpdateStatusForm";

function UpdateStatusFormModal({
  selectedRowKeys,
}: {
  selectedRowKeys: any[];
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:qualification_modal_title_update_status")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={800}
      destroyOnClose={true}
      maskClosable={false}
    >
      <UpdateStatusForm selectedRowKeys={selectedRowKeys} />
    </Modal>
  );
}

export default UpdateStatusFormModal;
