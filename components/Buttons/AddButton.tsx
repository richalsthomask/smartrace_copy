import React from "react";
import Icons from "../Icons";
import { Button } from "antd";
import { colors } from "../../lib/constants";

function AddButton({
  children,
  onClick,
  ...props
}: {
  children: React.ReactNode;
  onClick: any;
}) {
  return (
    <Button
      {...props}
      onClick={onClick}
      icon={<Icons.AddCircle />}
      onClick={onClick}
      style={{
        width: "auto",
        height: "44px",
        padding: "12px, 18px, 12px, 18px",
        borderRadius: "7px",
        color: colors.BLACKSWAN,
        display: "flex",
        alignItems: "center",
        fontSize: "14px",
        fontWeight: 500,
        background: colors.NOTYOCHEESE,
        border: "none",
        boxShadow: "none",
      }}>
      {children}
    </Button>
  );
}

export default AddButton;
