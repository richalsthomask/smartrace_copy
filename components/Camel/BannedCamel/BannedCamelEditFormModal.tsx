import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import BannedCamelEditForm from "./BannedCamelEditForm";
import { resetCamel } from "../../../store/slices/bannedCamelSlice";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";

function BannedCamelEditFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);
  const { bannedCamel } = useSelector((state: any) => state.bannedCamel);

  return (
    <Modal
      title={
        <div>
          <h3
            style={{
              fontSize: "26px",
              fontWeight: 400,
              margin: 0,
            }}
          >
            {t("common:banned_details_title", {
              applicationNo: bannedCamel?.CamelId,
            })}
          </h3>
        </div>
      }
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
        dispatch(resetCamel());
      }}
      width={800}
      destroyOnClose={true}
      maskClosable={false}
    >
      <BannedCamelEditForm />
    </Modal>
  );
}

export default BannedCamelEditFormModal;
