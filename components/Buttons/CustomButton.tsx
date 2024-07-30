import React from "react";
import { Button } from "antd";
import { colors } from "../../lib/constants";

function CustomButton({
  children,
  filled = true,
  fullWidth = false,
  loading,
  ...props
}: {
  [x: string]: any;
  children: React.ReactNode;
  filled?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
}) {
  return filled ? (
    <Button
      {...props}
      loading={loading}
      style={{
        width: fullWidth ? "100%" : "auto",
        height: "44px",
        padding: "8px, 14px, 8px, 14px",
        borderRadius: "8px",
        color: colors.BLACKSWAN,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "14px",
        fontWeight: 500,
        background: props.disabled ? colors.MERCURY: colors.NOTYOCHEESE,
        border: "none",
        boxShadow: "none",
      }}
    >
      {children}
    </Button>
  ) : (
    <Button
      {...props}
      loading={loading}
      style={{
        width: fullWidth ? "100%" : "auto",
        height: "44px",
        padding: "8px, 14px, 8px, 14px",
        borderRadius: "8px",
        color: colors.NIGHTSKY,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "14px",
        fontWeight: 500,
        background: colors.WHITE,
        border: `1px solid ${colors.BILLOWINGCLOUDS}`,
        boxShadow: "none",
      }}
    >
      {children}
    </Button>
  );
}

export default CustomButton;
