import { Tag } from "antd";
import { useTranslation } from "react-i18next";
import { colors } from "../../lib/constants";
import { ContentWrapper, Label } from "./style";
import Icons from "../Icons";

const tagStyle = {
  height: "25px",
  padding: "0px, 4px, 0px, 4px",
  borderRadius: "6px",
  gap: "4px",
};

export const Active = () => {
  const { t } = useTranslation();
  return (
    <Tag style={{ ...tagStyle, width: "86px" }} color={colors.SNOWWHITE}>
      <ContentWrapper>
        <Icons.TickCircle />
        <Label color={colors?.PESTERINGPESTO}>
          {t("common:statuses_text_active")}
        </Label>
      </ContentWrapper>
    </Tag>
  );
};

export const Inactive = () => {
  const { t } = useTranslation();
  return (
    <Tag style={{ ...tagStyle, width: "86px" }} color={colors.SNOWFLAKE}>
      <ContentWrapper>
        <Icons.MinusSquare />
        <Label color={colors?.SILVERSNIPPET}>
          {t("common:statuses_text_inactive")}
        </Label>
      </ContentWrapper>
    </Tag>
  );
};

export const Yes = () => {
  const { t } = useTranslation();
  return (
    <Tag style={{ ...tagStyle, width: "60px" }} color={colors.SNOWWHITE}>
      <ContentWrapper>
        <Icons.TickCircle />
        <Label color={colors?.PESTERINGPESTO}>
          {t("common:statuses_text_yes")}
        </Label>
      </ContentWrapper>
    </Tag>
  );
};

export const No = () => {
  const { t } = useTranslation();
  return (
    <Tag style={{ ...tagStyle, width: "60px" }} color={colors.SNOWFLAKE}>
      <ContentWrapper>
        <Icons.MinusSquare />
        <Label color={colors?.SILVERSNIPPET}>
          {t("common:statuses_text_no")}
        </Label>
      </ContentWrapper>
    </Tag>
  );
};

export const Deleted = () => {
  const { t } = useTranslation();
  return (
    <Tag style={{ ...tagStyle, width: "97px" }} color={colors.VORACIOUSWHITE}>
      <ContentWrapper>
        <Icons.TrashRed />
        <Label color={colors?.ROUGESARDE}>
          {t("common:statuses_text_deleted")}
        </Label>
      </ContentWrapper>
    </Tag>
  );
};

export const Available = () => {
  const { t } = useTranslation();
  return (
    <Tag style={{ ...tagStyle, width: "97px" }} color={colors.SNOWWHITE}>
      <ContentWrapper>
        <Icons.TickCircle />
        <Label color={colors?.PESTERINGPESTO}>
          {t("common:statuses_text_available")}
        </Label>
      </ContentWrapper>
    </Tag>
  );
};
