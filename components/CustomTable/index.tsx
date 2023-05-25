import React from "react";
import { Table } from "antd";
import { CustomTableStyled } from "./style";

function CustomTable({ ...props }) {
  return (
    <CustomTableStyled>
      <Table {...props} />
    </CustomTableStyled>
  );
}

export default CustomTable;
