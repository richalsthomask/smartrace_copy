import React from "react";
import { Tooltip } from "antd";
import { colors } from "../../lib/constants";

function CustomTooltip({
  children,
  ...props
}: {
  [x: string]: any;
  children: React.ReactNode;
}) {
  return (
    <Tooltip
      {...props}
      overlayInnerStyle={{
        borderRadius: "8px",
        paddingBottom: "8px",
        paddingRight: "12px",
        paddingTop: "8px",
        paddingLeft: "12px",
        background: colors.BLACKSWAN,
      }}
    >
      {children}
    </Tooltip>
  );
}

export default CustomTooltip;
