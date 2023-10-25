import React from "react";
import Icons from "../Icons";
import { Button, Select } from "antd";
import styled from "styled-components";
import { colors } from "../../lib/constants";
import { LoadingOutlined } from "@ant-design/icons";
import Buttons from "../Buttons";

const SelectStyled = styled.div`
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
  .ant-select:not(.ant-select-disabled):not(.ant-select-customize-input):not(
      .ant-pagination-size-changer
    ):hover
    .ant-select-selector {
    border-color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
`;

function CustomSelect({ ...props }) {
  const handleSearchClick = () => {
    if (props.onSearchClick) {
      props.onSearchClick();
    }
  };

  return (
    <SelectStyled>
      <Select
        {...props}
        suffixIcon={
          props.loading ? (
            <LoadingOutlined
              style={{ fontSize: "16px", color: colors.BLACKSWAN }}
            />
          ) : props.isSearchable ? (
            <Buttons.Ghost onClick={handleSearchClick} style={{ padding: 0 }}>
              <Icons.SearchNormal />
            </Buttons.Ghost>
          ) : (
            <Icons.TriangleDown />
          )
        }
        style={{
          width: props.customWidth ? props.customWidth : "100%",
          height: "44px",
          borderRadius: "8px",
          padding: "10px, 14px, 10px, 14px",
          border: `1px solid ${colors.SATINWHITE}`,
          boxShadow: `0px 1px 2px 0px ${colors.MIDNIGHTPINESDIMMED10}`,
        }}
      />
    </SelectStyled>
  );
}

export default CustomSelect;
