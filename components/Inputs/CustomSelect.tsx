import React from "react";
import Icons from "../Icons";
import { Select } from "antd";
import Buttons from "../Buttons";
import { SelectStyled } from "./style";
import { colors } from "../../lib/constants";
import { LoadingOutlined } from "@ant-design/icons";

function CustomSelect({ ...props }) {
  const handleSearchClick = () => {
    if (props.onSearchClick) {
      props.onSearchClick();
    }
  };

  return (
    <SelectStyled>
      <Select
        className={props.loading ? "loading-select" : ""}
        {...props}
        suffixIcon={
          props.loading ? (
            <LoadingOutlined
              style={{ fontSize: "20px", color: colors.NOTYOCHEESE }}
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
          // height: "44px",
          // borderRadius: "8px",
          // padding: "10px, 14px, 10px, 14px",
          // border: `1px solid ${colors.SATINWHITE}`,
          // boxShadow: `0px 1px 2px 0px ${colors.MIDNIGHTPINESDIMMED10}`,
        }}
        // dropdownStyle={{
        //   minWidth: "700px",
        // }}
      />
    </SelectStyled>
  );
}

export default CustomSelect;
