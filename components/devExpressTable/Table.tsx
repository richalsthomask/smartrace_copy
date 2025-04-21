import "devextreme/dist/css/dx.material.blue.light.css";

import React, { useState, useRef } from "react";
import DataGrid, {
  Column,
  Export,
  Selection,
  Paging,
  type DataGridTypes,
  Pager,
  FilterRow,
  HeaderFilter,
  ColumnChooser,
} from "devextreme-react/data-grid";
import { jsPDF } from "jspdf";
import type dxDataGrid from "devextreme/ui/data_grid";
import { exportDataGrid as exportDataGridToPDF } from "devextreme/pdf_exporter";
import { exportDataGrid as exportDataGridToExcel } from "devextreme/excel_exporter";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import { LoadingIcon } from "../common/appIcons";
import { data } from "./data";
const exportFormats = ["pdf", "xlsx"];

const onExporting = (e: DataGridTypes.ExportingEvent) => {
  if (e.format === "pdf") {
    const doc = new jsPDF();
    exportDataGridToPDF({
      jsPDFDocument: doc,
      component: e.component,
      indent: 5,
    }).then(() => {
      doc.save("Companies.pdf");
    });
  } else if (e.format === "xlsx") {
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet("Main sheet");

    exportDataGridToExcel({
      component: e.component,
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
  }
};

export default function Table() {
  const [loading, setLoading] = useState(false);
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

  return (
    <div style={{ position: "relative" }}>
      {loading && (
        <div className="loading-screen">
          <img src="/loading.gif" alt="Loading..." />
        </div>
      )}
      <button onClick={openColumnChooser} style={{ marginBottom: "10px" }}>
        Open Column Chooser
      </button>
      <DataGrid
        ref={dataGridRef}
        dataSource={data}
        keyExpr="ID"
        allowColumnReordering={true}
        showBorders={true}
        onExporting={onExporting}
        remoteOperations={{ sorting: true }}
        onOptionChanged={(e) => {
          return;
          if (
            e.fullName?.includes("columns") &&
            e.fullName?.includes("sortOrder")
          ) {
            const columnIndex = parseInt(
              e.fullName.match(/\[(\d+)\]/)?.[1] || "0",
              10
            );
            const sortOrder = e.value;
            const sortField =
              e.component.getVisibleColumns()[columnIndex]?.dataField;

            if (sortField && sortOrder) {
              console.log("Sorting by:", sortField, sortOrder);
              setLoading(true);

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
            }
          }
        }}
      >
        <FilterRow visible={true} />
        <HeaderFilter visible={true} />
        <ColumnChooser enabled={true} />
        <Selection mode="multiple" showCheckBoxesMode="always" />
        <Paging defaultPageSize={10} />
        <Pager
          visible={true}
          showPageSizeSelector={true}
          allowedPageSizes={[5, 10, 20]}
          showNavigationButtons={true}
        />
        <Export enabled={true} formats={exportFormats} />
        <Column dataField="CompanyName" dataType="string" />
        <Column dataField="Phone" dataType="string" />
        <Column dataField="Fax" dataType="string" />
        <Column dataField="City" dataType="string" />
        <Column dataField="State" dataType="string" />
        <Column dataField="Email" dataType="string" visible={false} />
      </DataGrid>
    </div>
  );
}
