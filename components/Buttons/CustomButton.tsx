import React from "react";
import Icons from "../Icons";
import { Button } from "antd";
import { colors } from "../../lib/constants";

function CustomButton({
  children,
  filled = true,
  ...props
}: {
  children: React.ReactNode;
  filled: Boolean;
}) {
  return filled ? (
    <Button
      {...props}
      style={{
        width: "auto",
        height: "44px",
        padding: "8px, 14px, 8px, 14px",
        borderRadius: "8px",
        color: colors.BLACKSWAN,
        display: "flex",
        alignItems: "center",
        fontSize: "14px",
        fontWeight: 500,
        background: colors.NOTYOCHEESE,
        border: "none",
        boxShadow: "none",
      }}
    >
      {children}
    </Button>
  ) : (
    <Button
      {...props}
      style={{
        width: "auto",
        height: "44px",
        padding: "8px, 14px, 8px, 14px",
        borderRadius: "8px",
        color: colors.NIGHTSKY,
        display: "flex",
        alignItems: "center",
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
