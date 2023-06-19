import React from "react";
import { Table } from "antd";
import { CustomTableStyled } from "./style";
import type { PaginationProps } from "antd";
import { useTranslation } from "react-i18next";
import { ITEMS_PER_PAGE } from "../../lib/constants";

function CustomTable({ ...props }) {
  const { t } = useTranslation();

  let requestedPage = props.currentPage;

  const itemRender: PaginationProps["itemRender"] = (
    _,
    type,
    originalElement
  ) => {
    if (type === "prev") {
      return <a>{t("common:pagination_previous")}</a>;
    }
    if (type === "next") {
      return <a>{t("common:pagination_next")}</a>;
    }
    return originalElement;
  };

  console.log("props.dataSource.length", props.dataSource.length);

  // Calculate the total number of pages
  const totalPages = Math.ceil(props.dataSource.length / ITEMS_PER_PAGE);

  // Get the current page number (assuming the page index starts from 1)
  let currentPage = 1; // Set the default value

  // Example: If you want to display items for the 3rd page

  if (requestedPage > 0 && requestedPage <= totalPages) {
    currentPage = requestedPage;
  }

  // Calculate the offset and limit for the current page
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;
  const limit = ITEMS_PER_PAGE;

  return (
    <CustomTableStyled>
      <Table
        {...props}
        pagination={{
          itemRender: itemRender,
          showTotal(total, range) {
            return t("common:pagination_page_count", {
              current: currentPage,
              total: totalPages,
            });
          },
        }}
      />
    </CustomTableStyled>
  );
}

export default CustomTable;
