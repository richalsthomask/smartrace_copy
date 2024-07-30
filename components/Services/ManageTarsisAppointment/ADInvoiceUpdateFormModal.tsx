import React from "react";
import { formModalEightToggler } from "../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import ADInvoiceUpdateForm from "./ADInvoiceUpdateForm";

function ADInvoiceUpdateFormModal({ cameldetailsId }: { cameldetailsId: any }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalEightVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:tarsis_modal_title_ad_invoice_update")}
      footer={false}
      open={formModalEightVisible}
      onCancel={() => {
        dispatch(formModalEightToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}>
      <ADInvoiceUpdateForm cameldetailsId={cameldetailsId} />
    </Modal>
  );
}

export default ADInvoiceUpdateFormModal;
