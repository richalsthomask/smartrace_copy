import React from "react";
import { Input } from "antd";
import { InputStyled } from "./style";
import { colors } from "../../lib/constants";

function CustomInput({ ...props }) {
  return (
    <InputStyled>
      <Input
        {...props}
        style={{
          width: "100%",
          height: "44px",
          borderRadius: "8px",
          border: `1px solid ${colors.SATINWHITE}`,
          boxShadow: `0px 1px 2px 0px ${colors.MIDNIGHTPINESDIMMED10}`,
        }}
      />
    </InputStyled>
  );
}

export default CustomInput;
