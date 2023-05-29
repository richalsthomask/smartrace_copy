import React from "react";
import { Input } from "antd";
import styled from "styled-components";
import { colors } from "../../lib/constants";

const InputStyled = styled.div`
  .ant-input {
    padding: 10px, 14px, 10px, 14px !important;
  }
  .ant-input:hover {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-input:focus {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
`;

function CustomInput({ ...props }) {
  return (
    <InputStyled>
      <Input
        {...props}
        // status="error"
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
