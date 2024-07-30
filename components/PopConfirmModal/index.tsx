import React from "react";
import Modal from "../../components/CustomModal";
import { useTranslation } from "react-i18next";
import { Button, Skeleton } from "antd";
import { colors } from "../../lib/constants";

function PopConfirmModal({
  message,
  open,
  setOpen,
  onClick,
  loading,
  btnLoading,
}: {
  message: string;
  open: boolean;
  setOpen: any;
  onClick: any;
  loading: boolean;
  btnLoading: boolean;
}) {
  const { t } = useTranslation();

  return (
    <Modal
      title={t("common:popup_confirm_alert_text")}
      footer={false}
      open={open}
      onCancel={() => {
        setOpen(false);
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}>
      {loading ? (
        <Skeleton paragraph active />
      ) : (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
          }}>
          <div
            style={{
              marginBottom: "30px",
              alignSelf: "flex-start",
            }}>
            <span
              style={{
                fontSize: "12px",
                fontWeight: "400",
                color: "#8F8F8F",
              }}>
              {message}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignSelf: "flex-end",
              marginTop: "auto",
            }}>
            <Button
              style={{
                borderRadius: "100px",
                color: colors.NOTYOCHEESE,
                width: "95px",
                height: "30px",
                fontSize: "13px",
                marginRight: "10px",
              }}
              onClick={() => setOpen(false)}>
              {t("common:popup_confirm_cancel_text")}
            </Button>
            <Button
              style={{
                borderRadius: "100px",
                background: colors.NOTYOCHEESEDIMMED30,
                color: colors.NOTYOCHEESE,
                width: "95px",
                height: "30px",
                fontSize: "13px",
                border: "none",
                marginLeft: "10px",
              }}
              onClick={onClick}
              loading={btnLoading}>
              {t("common:popup_confirm_ok_text")}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default PopConfirmModal;
