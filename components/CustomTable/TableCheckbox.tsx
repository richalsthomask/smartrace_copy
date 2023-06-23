import React from "react";
import { Checkbox } from "antd";
import styled from "styled-components";

const StyledCheckbox = styled(Checkbox)`
  &.custom-checkbox .ant-checkbox-inner {
    /* Default styles for not checked */
    background-color: ${(props) => props.theme.colors.WHITE};
    border: 1px solid ${(props) => props.theme.colors.NOTYOCHEESE};
    box-shadow: 0px 1px 3px 0px #00000033 inset;
  }

  &.custom-checkbox .ant-checkbox:hover .ant-checkbox-inner {
    /* Styles for not checked and hover */
    background-color: ${(props) => props.theme.colors.WHITE};
    border: 1px solid ${(props) => props.theme.colors.NOTYOCHEESE};
  }

  &.custom-checkbox .ant-checkbox-checked .ant-checkbox-inner {
    /* Styles for checked */
    background-color: ${(props) => props.theme.colors.NOTYOCHEESE};
    border: 1px solid ${(props) => props.theme.colors.NOTYOCHEESE};
  }

  &.custom-checkbox .ant-checkbox-checked:hover .ant-checkbox-inner,
  &.custom-checkbox
    .ant-checkbox-checked.ant-checkbox:hover
    .ant-checkbox-inner {
    /* Styles for checked and hover */
    background-color: ${(props) => props.theme.colors.NOTYOCHEESE};
    border: 1px solid ${(props) => props.theme.colors.NOTYOCHEESE};
  }
`;

function TableCheckbox({ ...props }) {
  return <StyledCheckbox {...props} className="custom-checkbox" />;
}

export default TableCheckbox;
