import _ from "lodash";
import Buttons from "../../Buttons";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Col, Drawer, Row, Space } from "antd";
import Checkbox from "../../CustomTable/TableCheckbox";

function ExtraContent({
  handleExportClick,
  additionalColumns,
  setColumns,
  columns,
}: {
  handleExportClick: any;
  additionalColumns: any;
  setColumns: any;
  columns: any;
}) {
  const { t } = useTranslation();

  const [drawerVisible, setDrawerVisible] = useState(false);

  const handleCheckboxChange = (key: any, checked: boolean) => {
    if (checked) {
      const selectedColumn = _.find(columns, (column) => column.key === key);
      if (!selectedColumn) {
        const newColumn = _.find(
          additionalColumns,
          (column) => column.key === key
        );
        if (newColumn) {
          setColumns([...columns, newColumn]);
        }
      }
    } else {
      const updatedColumns = _.filter(columns, (column) => column.key !== key);
      setColumns(updatedColumns);
    }
  };

  return (
    <Space>
      <Buttons.Customize onClick={() => setDrawerVisible(true)}>
        {t("common:button_text_customize_columns")}
      </Buttons.Customize>
      <Buttons.Download onClick={handleExportClick}>
        {t("common:button_text_download")}
      </Buttons.Download>
      <Drawer
        title="Customize Columns"
        width={300}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        <Row>
          {_.map(additionalColumns, (column: any) => (
            <Col span={24}>
              <Checkbox
                style={{ marginBottom: "10px" }}
                key={column.key}
                checked={_.some(columns, (col: any) => col.key === column.key)}
                onChange={(e: any) =>
                  handleCheckboxChange(column.key, e.target.checked)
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
