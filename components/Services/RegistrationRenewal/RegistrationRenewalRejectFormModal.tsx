import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalTenToggler } from "../../../store/slices/commonSlice";
import Modal from "../../CustomModal";
import RegistrationRenewalRejectForm from "./RegistrationRenewalRejectForm";

function RegistrationRenewalRejectFormModal({
  recordToDelete,
}: {
  recordToDelete: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTenVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:renewal_requests_reject_modal_title")}
      footer={false}
      open={formModalTenVisible}
      onCancel={() => {
        dispatch(formModalTenToggler(false));
      }}
      width={900}
      destroyOnClose={true}
      maskClosable={false}>
      <RegistrationRenewalRejectForm recordToDelete={recordToDelete} />
    </Modal>
  );
}

export default RegistrationRenewalRejectFormModal;
