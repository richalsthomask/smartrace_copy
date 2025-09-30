import React from "react";
import Modal from "../../CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { formModalToggler } from "../../../store/slices/commonSlice";
import CancelTahjeenHoldResultForm from "./CancelTahjeenHoldResultForm";

function CancelTahjeenHoldResultFormModal({
  cancelTahjeenHoldResult,
  fetchData,
}: {
  cancelTahjeenHoldResult: any;
  fetchData: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale } = useRouter();
  const { formModalVisible } = useSelector((state: any) => state.common);
  return (
    <Modal
      title={t("common:tahjeen_hold_result_cancel_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={900}
      destroyOnClose={true}
      maskClosable={false}
    >
      <CancelTahjeenHoldResultForm
        cancelTahjeenHoldResultState={cancelTahjeenHoldResult}
        fetchData={fetchData}
      />
    </Modal>
  );
}

export default CancelTahjeenHoldResultFormModal;
