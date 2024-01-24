import * as XLSX from "xlsx";
const { utils } = XLSX;

export function exportTableToExcel<T>(
  tableData: T[],
  fileName: string,
  sheetName: string
) {
  const workbook = utils.book_new();
  const worksheet = utils.json_to_sheet(tableData);
  utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
}
