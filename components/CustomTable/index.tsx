import React from "react";
import { Table } from "antd";
import { CustomTableStyled } from "./style";
import { useTranslation } from "react-i18next";

function CustomTable({ ...props }) {
  const { t } = useTranslation();

  return (
    <CustomTableStyled>
      <Table
        {...props}
        pagination={
          props.pagination
            ? {
                ...props.pagination,
                showTotal: (total: any) =>
                  `${total} ${t("common:pagination_label_items")}`,
              }
            : false
        }
      />
    </CustomTableStyled>
  );
}

export default CustomTable;
