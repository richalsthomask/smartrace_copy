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

export default function Table({
  data,
  loading,
  selectedRows,
  setSelectedRows,
  emptyTableMessage = "No data available",
  tableTitle = "",
  tableSubTitle = "",
  columns,
}: {
  data: any[];
  loading?: boolean;
  selectedRows?: any[];
  setSelectedRows?: any;
  emptyTableMessage: string;
  tableTitle: string;
  tableSubTitle: string;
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
  }[];
}) {
  const dataGridRef = useRef(null);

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

        exportDataGridToExcel({
          component: instance,
          worksheet,
          autoFilterEnabled: true,
        }).then(() => {
          workbook.xlsx.writeBuffer().then((buffer) => {
            saveAs(
              new Blob([buffer], { type: "application/octet-stream" }),
              "DataGrid.xlsx"
            );
          });
        });
      } else {
        console.warn("DataGrid instance not available");
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      document
        .querySelectorAll(".dx-item-content.dx-list-item-content")
        .forEach((el) => {
          if (el.textContent?.trim() === "true") {
            el.textContent = "Active";
          } else if (el.textContent?.trim() === "false") {
            el.textContent = "Inactive";
          }
        });
      document
        .querySelectorAll("input.dx-texteditor-input")
        .forEach((input) => {
          const value = (input as HTMLInputElement).value.trim();
          if (value === "true") (input as HTMLInputElement).value = "Active";
          else if (value === "false")
            (input as HTMLInputElement).value = "Inactive";
        });
    }, 10);

    return () => clearInterval(interval);
  }, []);

  const generatePageSizes = () => {
    const total = data.length;
    const sizes = [5, 10, 20, 50, 100, 200].filter((size) => size < total);
    sizes.push(total); // Add the total length as the last option
    return sizes;
  };

  return (
    <CustomCard
      title={<CardTitle title={tableTitle} subTitle={tableSubTitle} />}
      extra={
        <TableButtons
          handleExportClick={exportToExcel}
          handleCustomizeColumns={openColumnChooser}
        />
      }
    >
      {loading ? (
        <TableLoader />
      ) : data?.length < 1 ? (
        <NotFound description={emptyTableMessage} />
      ) : (
        <DataGrid
          ref={dataGridRef}
          dataSource={data}
          keyExpr="Id"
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
        >
          <HeaderFilter visible={false} />
          <FilterRow visible={true} />
          {selectedRows && (
            <Selection mode="multiple" showCheckBoxesMode="always" />
          )}
          <Paging defaultPageSize={10} />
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
