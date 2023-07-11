import React from "react";
import Icons from "../Icons";
import { Popconfirm } from "antd";
import { useTranslation } from "react-i18next";
import PopconfirmTitle from "./PopconfirmTitle";
import { colors } from "../../lib/constants";

function CustomPopconfirm({
  children,
  loading,
  ...props
}: {
  children: React.ReactNode;
  loading: boolean;
  [x: string]: any;
}) {
  const { t } = useTranslation();

  const okButtonStyle = {
    borderRadius: "100px",
    background: colors.NOTYOCHEESEDIMMED30,
    color: colors.NOTYOCHEESE,
    width: "95px",
    height: "30px",
    fontSize: "13px",
    border: "none",
  };

  const cancelButtonStyle = {
    borderRadius: "100px",
    color: colors.NOTYOCHEESE,
    width: "95px",
    height: "30px",
    fontSize: "13px",
  };

  return (
    <Popconfirm
      {...props}
      icon={<Icons.Exclamation />}
      overlayInnerStyle={{ borderRadius: "16px" }}
      overlayClassName="custom-popconfirm-custom-style"
      okButtonProps={{ style: okButtonStyle, loading: loading }}
      cancelButtonProps={{
        style: cancelButtonStyle,
      }}
      title={
        <PopconfirmTitle
          title={t("common:popup_confirm_alert_text")}
          subTitle={props.title}
        />
      }
    >
      {children}
    </Popconfirm>
  );
}

export default CustomPopconfirm;
