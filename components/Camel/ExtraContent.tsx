import _ from "lodash";
import Buttons from "../Buttons";
import React, { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { Col, Drawer, Row, Space } from "antd";
import Checkbox from "../CustomTable/TableCheckbox";
import Popconfirm from "../../components/CustomPopconfirm";

function ExtraContent({
  handleExportClick,
  additionalColumns,
  setColumns,
  columns,
  handleBulkDelete,
  updateStatusClick,
  additionalButtons = false,
}: {
  handleExportClick: any;
  additionalColumns: any;
  setColumns: any;
  columns: any;
  handleBulkDelete: any;
  updateStatusClick: any;
  additionalButtons: boolean;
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
            (column) => column.key === "Action"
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
      {additionalButtons ? (
        <Fragment>
          <Popconfirm
            placement="bottom"
            description={t("common:qualification_bulk_deleted_confirm_text")}
            onConfirm={handleBulkDelete}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Buttons.Button filled={false}>
              {t("common:btn_text_bulk_delete")}
            </Buttons.Button>
          </Popconfirm>
          <Buttons.Button filled={false} onClick={updateStatusClick}>
            {t("common:btn_text_update_status")}
          </Buttons.Button>
        </Fragment>
      ) : null}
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
