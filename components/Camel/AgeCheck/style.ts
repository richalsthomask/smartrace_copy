import styled from "styled-components";

export const RadioGroupWrapper = styled.div`
  margin-bottom: 20px;
  .ant-radio-button-wrapper-checked {
    background: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
    color: ${(props) => props.theme.colors.BLACK} !important;
  }
  .ant-radio-button-wrapper-checked::before {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-radio-button-wrapper-checked:not(
      .ant-radio-button-wrapper-disabled
    )::before {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-radio-button-wrapper-checked:not(
      .ant-radio-button-wrapper-disabled
    )::before {
    background-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-radio-button-wrapper:hover {
    color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-radio-group-solid .ant-radio-button-wrapper-checked:hover {
    color: ${(props) => props.theme.colors.BLACK} !important;
  }
`;

export const StyledCheckbox = styled.div`
  /* margin-bottom: 20px; */
  .ant-checkbox-checked .ant-checkbox-inner {
    background-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-checkbox-wrapper:hover .ant-checkbox-checked:after {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
`;
