import React from "react";
import Icons from "../Icons";
import { Button } from "antd";
import { colors } from "../../lib/constants";

function DownloadButton({
  children,
  ...props
}: {
  children: React.ReactNode;
  [x: string]: any;
}) {
  return (
    <Button
      {...props}
      icon={<Icons.Import />}
      style={{
        width: "auto",
        height: "42px",
        padding: "12px, 18px, 12px, 18px",
        borderRadius: "7px",
        color: colors.WHITE,
        display: "flex",
        alignItems: "center",
        fontSize: "14px",
        fontWeight: 500,
        background: colors.BLACKSWAN,
        border: "none",
        boxShadow: "none",
      }}
    >
      {children}
    </Button>
  );
}

export default DownloadButton;
