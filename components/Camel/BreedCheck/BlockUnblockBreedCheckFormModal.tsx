import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../CustomModal";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import BlockUnblockBreedCheckForm from "./BlockUnblockBreedCheckForm";
import { useRouter } from "next/router";

function BlockUnblockBreedCheckFormModal({
  selectedAgeBreedCheckId,
  setFetchDataNow,
}: {
  selectedAgeBreedCheckId: any;
  setFetchDataNow: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale } = useRouter();

  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:age_breed_check_blockunblock_modal_title", {
        type: locale === "ar" ? "تكاثر" : "Breed",
        IsBlocked:
          selectedAgeBreedCheckId?.IsBlocked === "True"
            ? locale === "ar"
              ? "حاجز"
              : "Block"
            : locale === "ar"
            ? "رفع الحظر"
            : "Un Block",
      })}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={900}
      destroyOnClose={true}
      maskClosable={false}
    >
      <BlockUnblockBreedCheckForm
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
    </Modal>
  );
}

export default BlockUnblockBreedCheckFormModal;
