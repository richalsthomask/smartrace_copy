import _ from "lodash";
import Buttons from "../Buttons";
import React, { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { Col, Drawer, Row, Space } from "antd";
import Checkbox from "../CustomTable/TableCheckbox";

function ExtraContent({
  handleExportClick,
  additionalColumns,
  setColumns,
  columns,
  additionalButtons,
}: {
  handleExportClick: any;
  additionalColumns: any;
  setColumns: any;
  columns: any;
  additionalButtons: React.ReactNode;
}) {
  const { t } = useTranslation();

  const [drawerVisible, setDrawerVisible] = useState(false);

  const handleCustomizeColumns = (key: any, checked: boolean) => {
    if (key === "Action") {
      // Skip handling for the action column
      return;
    }
    if (checked) {
      const selectedColumn = _.find(columns, (column) => column.key === key);
      if (!selectedColumn) {
        const newColumn = _.find(
          additionalColumns,
          (column) => column.key === key
        );
        if (newColumn) {
          const actionColumn = _.find(
            columns,
            (column) => _.lowerCase(column.key) === "action"
          );
          const index = actionColumn
            ? columns.indexOf(actionColumn)
            : columns.length;
          setColumns((prevColumns: any[]) => [
            ...prevColumns.slice(0, index),
            newColumn,
            ...prevColumns.slice(index),
          ]);
        }
      }
    } else {
      const updatedColumns = _.filter(columns, (column) => column.key !== key);
      setColumns(updatedColumns);
    }
  };

  return (
    <Space>
      {additionalButtons ? additionalButtons : null}
      <Buttons.Customize onClick={() => setDrawerVisible(true)}>
        {t("common:button_text_customize_columns")}
      </Buttons.Customize>
      <Buttons.Download onClick={handleExportClick}>
        {t("common:button_text_download")}
      </Buttons.Download>
      <Drawer
        title={t("common:customize_column_drawer_title")}
        width={300}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        <Row>
          {_.map(additionalColumns, (column: any) => (
            <Col span={24} key={`extracontent-additional-clumns-${column.key}`}>
              <Checkbox
                style={{ marginBottom: "10px" }}
                key={column.key}
                checked={_.some(
                  columns,
                  (col: any) => col?.key === column?.key
                )}
                onChange={(e: any) =>
                  handleCustomizeColumns(column.key, e.target.checked)
                }
              >
                {column.title}
              </Checkbox>
            </Col>
          ))}
        </Row>
      </Drawer>
    </Space>
  );
}

export default ExtraContent;
