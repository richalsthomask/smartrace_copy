import _ from "lodash";
import Buttons from "../Buttons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Space } from "antd";

export default function TableButtons({
  handleExportClick,
  handleCustomizeColumns,
  additionalButtons,
}: {
  handleExportClick: any;
  handleCustomizeColumns: any;
  additionalButtons?: React.ReactNode;
}) {
  const { t } = useTranslation();

  return (
    <Space>
      {additionalButtons ? additionalButtons : null}
      <Buttons.Customize onClick={handleCustomizeColumns}>
        {t("common:button_text_customize_columns")}
      </Buttons.Customize>
      <Buttons.Download onClick={handleExportClick}>
        {t("common:button_text_download")}
      </Buttons.Download>
    </Space>
  );
}
