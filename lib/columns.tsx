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

export const manageUsersColumns = (t: any) => [
  {
    title: t("common:manage_users_table_column_username"),
    dataIndex: "username",
    key: "username",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_users_table_column_first_name"),
    dataIndex: "first_name",
    key: "first_name",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:manage_users_table_column_last_name"),
    dataIndex: "last_name",
    key: "last_name",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:manage_users_table_column_profile_name"),
    dataIndex: "profile_name",
    key: "profile_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_users_table_column_email_address"),
    dataIndex: "email_address",
    key: "email_address",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_users_table_column_phone_number"),
    dataIndex: "phone_number",
    key: "phone_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
];

export const manageMobileUsersColumns = (t: any) => [
  {
    title: t("common:manage_mobile_users_table_column_username"),
    dataIndex: "username",
    key: "username",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_participant_number"),
    dataIndex: "participant_number",
    key: "participant_number",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_participant_name"),
    dataIndex: "participant_name",
    key: "participant_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_nationality"),
    dataIndex: "nationality",
    key: "nationality",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_email_address"),
    dataIndex: "email_address",
    key: "email_address",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_phone_number"),
    dataIndex: "phone_number",
    key: "phone_number",
    render: (text: any, record: any, index: any) => (
      <TableBlackText>{text}</TableBlackText>
    ),
  },
];
