// import "devextreme/dist/css/dx.material.blue.light.css";

import React, { useState, useRef, useEffect } from "react";
import DataGrid, {
  Column,
  Selection,
  Paging,
  Pager,
  FilterRow,
  HeaderFilter,
  ColumnHeaderFilter,
  Summary,
  TotalItem,
} from "devextreme-react/data-grid";
import { exportDataGrid as exportDataGridToExcel } from "devextreme/excel_exporter";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import { data } from "./data";
import { TableLoader } from "../Loaders";
import NotFound from "../NotFound";
import CustomCard from "../CustomCard";
import CardTitle from "../CustomCard/CardTitle";
import TableButtons from "./TableButtons";
import Head from "next/head";
import { Header } from "antd/es/layout/layout";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import { exportDataGrid } from "devextreme/excel_exporter";
import moment from "moment";

export default function DevExpressTable({
  data,
  loading,
  selectedRows,
  setSelectedRows,
  emptyTableMessage = "No data available",
  tableTitle = "",
  tableSubTitle = false,
  columns,
  keyExpr = "Id",
  enableButtons = true,
  defaultPageSize = 10,
  smallLoading = false,
  additionalButtons,
  summary,
  onRowClick, // <-- add this prop
}: {
  data: any[];
  loading?: boolean;
  selectedRows?: any[];
  setSelectedRows?: any;
  emptyTableMessage: string;
  tableTitle: string;
  tableSubTitle?: string | boolean;
  columns?: {
    label: string;
    value: string;
    visible?: boolean;
    cellRender?: any;
    alignment?: "center" | "left" | "right";
    dataType?: "string" | "number" | "date" | "boolean";
    headerFilter?: {
      visible?: boolean;
      dataSource?: any[];
      allowSearch?: boolean;
      searchTimeout?: number;
    };
    allowFiltering?: boolean;
    filterOperations?: string[];
  }[];
  keyExpr?: string;
  enableButtons?: boolean;
  defaultPageSize?: number;
  smallLoading?: boolean;
  additionalButtons?: React.ReactNode;
  summary?: string[];
  onRowClick?: (record: any, rowIndex: number) => any; // <-- add this type
}) {
  const dataGridRef = useRef(null);
  const { t } = useTranslation("common");
  const router = useRouter();

  const openColumnChooser = () => {
    if (dataGridRef.current) {
      const instance = (dataGridRef.current as any)?.instance?.();
      if (instance && typeof instance.showColumnChooser === "function") {
        instance.showColumnChooser();
      } else {
        console.warn("showColumnChooser not available");
      }
    }
  };

  const exportToExcel = () => {
    if (dataGridRef.current) {
      const instance = (dataGridRef.current as any)?.instance?.();
      if (instance) {
        const workbook = new Workbook();
        const worksheet = workbook.addWorksheet("Main sheet");

        exportDataGrid({
          component: instance,
          worksheet,
          autoFilterEnabled: true,
        }).then(() => {
          workbook.xlsx.writeBuffer().then((buffer: ArrayBuffer) => {
            const fileName = `${tableTitle} ${moment().format(
              "DD-MM-YYYY"
            )} ${moment().format("HH-mm")}.xlsx`; // Combine tableTitle and timestamp
            const blob = new Blob([buffer], {
              type: "application/octet-stream",
            });
            saveAs(blob, fileName); // Use the generated file name
          });
        });
      } else {
        console.warn("DataGrid instance not available");
      }
    }
  };

  const generatePageSizes = () => {
    const pagesizes = [5, 10, 20, 50, 100, 200];
    const total = data.length;
    const sizes = pagesizes.filter((size) => size < total);
    const nextBiggestValue = pagesizes[sizes.length];
    if (nextBiggestValue && sizes[sizes.length + 1] !== nextBiggestValue)
      sizes.push(nextBiggestValue);
    return sizes;
  };

  return (
    <CustomCard
      style={{ marginTop: "10px" }}
      title={<CardTitle title={tableTitle} subTitle={tableSubTitle} />}
      extra={
        enableButtons ? (
          <TableButtons
            handleExportClick={exportToExcel}
            handleCustomizeColumns={openColumnChooser}
            additionalButtons={additionalButtons}
          />
        ) : null
      }
    >
      <style>{`
           .clickable-row tr{
              cursor: pointer;
              }
           .clickable-row tr:hover{
             opacity: 0.7;
              }
        `}</style>
      {loading ? (
        <TableLoader smallLoading={smallLoading} />
      ) : data?.length < 1 ? (
        <NotFound description={emptyTableMessage} />
      ) : (
        <DataGrid
          rtlEnabled={router?.locale === "ar"}
          ref={dataGridRef}
          dataSource={data}
          keyExpr={keyExpr}
          allowColumnReordering={true}
          showBorders={true}
          columnAutoWidth={true}
          columnChooser={{
            enabled: false,
            height: 400,
          }}
          // remoteOperations={{ sorting: true }}
          selectedRowKeys={selectedRows}
          onSelectionChanged={(e) => {
            setSelectedRows(e.selectedRowKeys);
          }}
          onRowClick={
            onRowClick
              ? (e) => onRowClick(e.data, e.rowIndex)?.onClick?.(e)
              : undefined
          }
          className={onRowClick ? "clickable-row" : ""}
        >
          <HeaderFilter visible={false} />
          <FilterRow visible={true} />
          {selectedRows && (
            <Selection mode="multiple" showCheckBoxesMode="always" />
          )}
          <Paging defaultPageSize={data?.length <= 5 ? 5 : defaultPageSize} />
          <Pager
            visible={true}
            showPageSizeSelector={true}
            allowedPageSizes={generatePageSizes()} // Dynamically generate page sizes
            showNavigationButtons={true}
          />
          {columns?.map((column, index) => (
            <Column
              key={index}
              dataField={column.value}
              caption={column.label}
              filterOperations={["contains"]}
              dataType={"string"}
              {...column}
            />
          ))}
          {summary && (
            <Summary
              recalculateWhileEditing={true}
              totalItems={summary?.map((val) => {
                return {
                  column: val,
                  summaryType: "sum",
                  displayFormat: "{0}",
                };
              })}
            />
          )}
        </DataGrid>
      )}
    </CustomCard>
  );
}

// onOptionChanged={(e) => {
//   console.log("Option changed:", selectedRows);
//   console.log(e);
//   return;
//   if (
//     e.fullName?.includes("columns") &&
//     e.fullName?.includes("sortOrder")
//   ) {
//     const columnIndex = parseInt(
//       e.fullName.match(/\[(\d+)\]/)?.[1] || "0",
//       10
//     );
//     const sortOrder = e.value;
//     const sortField =
//       e.component.getVisibleColumns()[columnIndex]?.dataField;

//     if (sortField && sortOrder) {
//       console.log("Sorting by:", sortField, sortOrder);
//       setLoading(true);

// Simulate API call — replace with your real fetch
//   fetch(`/api/sort?field=${sortField}&order=${sortOrder}`)
//     .then((res) => res.json())
//     .then((data) => {
//       e.component.option("dataSource", data);
//     })
//     .catch((err) => {
//       console.error("Sort API error:", err);
//     })
//     .finally(() => {
//       setLoading(false);
//     });
// }
//   }
// }}
