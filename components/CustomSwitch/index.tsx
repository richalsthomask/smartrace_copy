import { Switch } from "antd";
import React from "react";
import { SwitchStyled } from "./style";

function CustomSwitch({ ...props }) {
  return (
    <SwitchStyled>
      <Switch {...props} />
    </SwitchStyled>
  );
}

export default CustomSwitch;
