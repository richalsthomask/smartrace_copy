import React from "react";
import Buttons from "../../Buttons";
import { useTranslation } from "react-i18next";
import { Space } from "antd";

function ExtraContent() {
  const { t } = useTranslation();
  return (
    <Space>
      <Buttons.Customize>
        {t("common:button_text_customize_columns")}
      </Buttons.Customize>
      <Buttons.Download>{t("common:button_text_download")}</Buttons.Download>
    </Space>
  );
}

export default ExtraContent;
