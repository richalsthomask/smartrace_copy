import { TimePicker } from "antd";
import React from "react";
import { TimePickerStyled } from "./style";
import { colors } from "../../lib/constants";

function CustomTimePicker({ ...props }) {
  return (
    <TimePickerStyled>
      <TimePicker
        {...props}
        style={{
          width: "100%",
          height: "44px",
          borderRadius: "8px",
          border: `1px solid ${colors.SATINWHITE}`,
          boxShadow: `0px 1px 2px 0px ${colors.MIDNIGHTPINESDIMMED10}`,
        }}
      />
    </TimePickerStyled>
  );
}

export default CustomTimePicker;
