import { Input } from "antd";
import React from "react";
import { HeaderSearchBoxStyled } from "./style";
import { colors } from "../../lib/constants";

function HeaderSearchBox({ ...props }) {
  return (
    <HeaderSearchBoxStyled>
      <Input
        {...props}
        style={{ height: "44px", width: "383px", background: colors.CHEFSHAT }}
      />
    </HeaderSearchBoxStyled>
  );
}

export default HeaderSearchBox;
