import { DatePicker } from "antd";
import React from "react";
import { DatePickerStyled } from "./style";
import { colors } from "../../lib/constants";

function CustomDatePicker({ ...props }) {
  return (
    <DatePickerStyled>
      <DatePicker
        {...props}
        style={{
          width: "100%",
          height: "44px",
          borderRadius: "8px",
          border: `1px solid ${colors.SATINWHITE}`,
          boxShadow: `0px 1px 2px 0px ${colors.MIDNIGHTPINESDIMMED10}`,
        }}
      />
    </DatePickerStyled>
  );
}

export default CustomDatePicker;
