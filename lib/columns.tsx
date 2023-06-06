import { Space } from "antd";
import Icons from "../components/Icons";
import Tooltip from "../components/CustomTooltip";
import { TableBlackText, TableGreyText } from "../components/Titles";

export const cardRenewalRequestsColumns = (t: any) => [
  {
    title: t("common:dashboard_card_renewal_requests_table_column_date"),
    dataIndex: "date",
    key: "date",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:dashboard_card_renewal_requests_table_column_owner_name"),
    dataIndex: "owner_name",
    key: "owner_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:dashboard_card_renewal_requests_table_column_camel_name"),
    dataIndex: "camel_name",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t(
      "common:dashboard_card_renewal_requests_table_column_chipping_number"
    ),
    dataIndex: "chipping_number",
    key: "chipping_number",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:dashboard_card_renewal_requests_table_column_action"),
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
          <Icons.EditTwo />
        </Tooltip>
        <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
          <Icons.Trash />
        </Tooltip>
        <Tooltip placement="top" title={t("common:table_tooltip_more")}>
          <Icons.More />
        </Tooltip>
      </Space>
    ),
  },
];
