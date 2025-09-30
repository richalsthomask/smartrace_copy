import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import { formModalToggler } from "../../../store/slices/commonSlice";
import CancelBreedCheckForm from "./CancelBreedCheckForm";
import { useRouter } from "next/router";

function CancelBreedCheckFormModal({
  selectedAgeBreedCheckId,
  setFetchDataNow,
}: {
  selectedAgeBreedCheckId: any;
  setFetchDataNow: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale } = useRouter();

  const { formModalVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:age_breed_check_cancel_modal_title", {
        type: locale === "ar" ? "تكاثر" : "Breed",
      })}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={900}
      destroyOnClose={true}
      maskClosable={false}
    >
      <CancelBreedCheckForm
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
    </Modal>
  );
}

export default CancelBreedCheckFormModal;
