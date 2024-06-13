import styled from "styled-components";

export const InputStyled = styled.div`
  .ant-input {
    padding: 10px, 14px, 10px, 14px !important;
  }
  .ant-input:hover {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-input:focus {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-input-affix-wrapper-status-error:not(
      .ant-input-affix-wrapper-disabled
    ):not(.ant-input-affix-wrapper-borderless).ant-input-affix-wrapper {
    border-color: ${(props) => props.theme.colors.RED} !important;
  }
  .ant-input-affix-wrapper-status-success {
    border-color: ${(props) => props.theme.colors.RIVERVALLEY} !important;
  }
`;

export const SelectStyled = styled.div`
  width: 100%;
  .ant-select-selector {
    height: 44px !important;
    /* border: none !important; */
  }
  .ant-select-selection-search-input {
    height: 44px !important;
  }
  .ant-select-selection-placeholder,
  .ant-select-selection-item {
    display: flex !important;
    align-items: center !important;
  }
  .ant-select-status-error {
    border-color: ${(props) => props.theme.colors.RED} !important;
  }
  .ant-select:hover .ant-select-selector {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-select-dropdown {
    width: 600px !important; /* Adjust width as needed */
    min-width: 600px !important; /* Adjust width as needed */
  }
  .loading-select .ant-select-clear {
    display: none;
  }
`;

export const DatePickerStyled = styled.div`
  .ant-picker:not(.ant-picker-disabled).ant-picker-status-error {
    border-color: ${(props) => props.theme.colors.RED} !important;
  }
`;

export const TimePickerStyled = styled.div`
  .ant-picker:not(.ant-picker-disabled).ant-picker-status-error {
    border-color: ${(props) => props.theme.colors.RED} !important;
  }
`;
