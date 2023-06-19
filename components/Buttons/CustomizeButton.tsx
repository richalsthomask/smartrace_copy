import React from "react";
import Icons from "../Icons";
import { Button } from "antd";
import { colors } from "../../lib/constants";

function CustomizeButton({
  children,
  ...props
}: {
  children: React.ReactNode;
  [x: string]: any;
}) {
  return (
    <Button
      {...props}
      icon={<Icons.Edit />}
      style={{
        width: "auto",
        height: "42px",
        padding: "12px, 18px, 12px, 18px",
        borderRadius: "7px",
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

export default CustomizeButton;
