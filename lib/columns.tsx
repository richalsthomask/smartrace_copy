import moment from "moment";
import { Button, Space } from "antd";
import Icons from "../components/Icons";
import Buttons from "../components/Buttons";
import Switch from "../components/CustomSwitch";
import Tooltip from "../components/CustomTooltip";
import Popconfirm from "../components/CustomPopconfirm";
import Checkbox from "../components/CustomTable/TableCheckbox";
import {
  TableBlackText,
  TableGreyText,
  TableYellowText,
} from "../components/Titles";
import {
  proofingType,
  removeZeroAfterDecimal,
  replaceSemicolonAndRemoveLastComma,
} from "./utils";
import { Fragment } from "react";
import {
  Active,
  Available,
  Deleted,
  Inactive,
  No,
  Yes,
} from "../components/Statuses";
import _ from "lodash";
import { colors } from "./constants";
import useCreateEditDeleteAccess from "../hooks/useCreateEditDeleteAccess";
import dayjs from "dayjs";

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
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:dashboard_card_renewal_requests_table_column_camel_name"),
    dataIndex: "camel_name",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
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
      <TableBlackText noWrap={false}>{text}</TableBlackText>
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
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_users_table_column_email_address"),
    dataIndex: "email_address",
    key: "email_address",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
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
      <TableBlackText noWrap={false}>{text}</TableBlackText>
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
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_nationality"),
    dataIndex: "nationality",
    key: "nationality",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_email_address"),
    dataIndex: "email_address",
    key: "email_address",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_phone_number"),
    dataIndex: "phone_number",
    key: "phone_number",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
];

export let searchCamelsColumns = (
  t: any,
  locale: any,
  handleCamelIdClick: any,
  handleParticipantIdClick: any
) => [
  {
    title: t("common:search_camels_table_column_id"),
    dataIndex: "Id",
    key: "Id",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost
        onClick={() => handleCamelIdClick(record.Id)}
        style={{ padding: 0 }}
      >
        <TableYellowText>{text}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:search_camels_table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.CamelNameA : record?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => {
      const linkedMicrochipNumbers = _.split(
        record?.LinkedMicroChipNumbers,
        ","
      );
      return (
        <div>
          <TableGreyText>{record?.MicrochipNumber}</TableGreyText>
          <div>
            {_.map(linkedMicrochipNumbers, (microChipNumber, index) => (
              <TableGreyText
                key={`camel-list-microchipnumber-linked-microchipnumber-item-${index}`}
              >
                {microChipNumber}
              </TableGreyText>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_category"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:search_camels_table_column_participant_number"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost
        onClick={() => handleParticipantIdClick(record.ParticipantId)}
        style={{ padding: 0 }}
      >
        <TableYellowText>{text || "-"}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:search_camels_table_column_participant"),
    dataIndex: locale === "ar" ? "ParticipantA" : "ParticipantE",
    key: "participant",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.ParticipantA : record?.ParticipantE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer_number"),
    dataIndex: "DisplayTrainerNumber",
    key: "DisplayTrainerNumber",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost
        onClick={() => handleParticipantIdClick(record.ParticipantId)}
        style={{ padding: 0 }}
      >
        <TableYellowText>{text || "-"}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer"),
    dataIndex: locale === "ar" ? "TrainerNameA" : "TrainerNameE",
    key: "trainer",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.TrainerNameA || record?.TrainerNameE || "-"
          : record?.TrainerNameE || record?.TrainerNameA || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_type"),
    dataIndex: "CamelStatusName",
    key: "CamelStatusName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_is_active"),
    dataIndex: "IsActive",
    key: "is_active",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsActive ? <Active /> : <Inactive />,
  },
  {
    title: t("common:search_camels_table_column_camel_banned"),
    dataIndex: "IsCamelBanned",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsCamelBanned ? <Active /> : <Inactive />,
  },
  {
    title: t("common:search_camels_table_column_owner_banned"),
    dataIndex: "IsOwnerBanned",
    key: "owner_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsOwnerBanned ? <Active /> : <Inactive />,
  },
  {
    title: t("common:search_camels_table_column_trainer_banned"),
    dataIndex: "IsTrainerBanned",
    key: "trainer_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsTrainerBanned ? <Active /> : <Inactive />,
  },
  {
    title: t("common:search_camels_table_column_source"),
    dataIndex: "Source",
    key: "Source",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
];

export let searchCamelsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_breeder"),
    dataIndex: "Breeder",
    key: "Breeder",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_breeder_mobile_no"),
    dataIndex: "BreederMobileNo",
    key: "BreederMobileNo",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_checking_date"),
    dataIndex: "CheckingDate",
    key: "CheckingDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_reg_status"),
    dataIndex: "RegistartionStatusName",
    key: "RegistartionStatusName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_registration_date"),
    dataIndex: "RegistrationDate",
    key: "RegistrationDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let selfTrainingCamelsColumns = (
  t: any,
  locale: any,
  pathname: string,
  deleteSelfTrainById: any
) => [
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.CamelNameA : record?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_microchip_number"),
    dataIndex: "MicroChipNo",
    key: "MicroChipNo",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.ParticipantNameA : record?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ApplicantName"),
    dataIndex: "ApplicantName",
    key: "ApplicantName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:sself_training__table_table_column_age"),
    dataIndex: "CamelAge",
    key: "CamelAge",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text || "-"}</TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_table_Season"),
    dataIndex: "Season",
    key: "Season",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_table_StatusName"),
    dataIndex: "StatusName",
    key: "StatusName",
    render: (text: any, record: any, index: any) =>
      record?.Status === 1 ? <Active /> : <Inactive />,
  },
  {
    title: t("common:self_training__table_column_Lock"),
    dataIndex: "Lock",
    key: "trainer_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.Lock ? <Yes /> : <No />,
  },
  {
    title: t("common:self_training__table_column_source"),
    dataIndex: "Source",
    key: "Source",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
      record?.Status == 1 &&
      record?.Source === "DXB" ? (
        <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:self_train_single_delete_confirm_text")}
            onConfirm={() => deleteSelfTrainById(record?.Id)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.Trash />
          </Popconfirm>
        </Tooltip>
      ) : null,
  },
];

export let selfTrainingCamelsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:self_training__table_column_ContactNumber"),
    dataIndex: "ApplicantContact",
    key: "ApplicantContact",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_LockDate"),
    dataIndex: "LockDate",
    key: "LockDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:self_training__table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let qualificationCamelsColumns = (
  t: any,
  locale: any,
  pathname: any,
  deleteQualificationById: any,
  handleQualifiedCamelStatus: any
) => [
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.CamelNameA : record?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_microchip_number"),
    dataIndex: "MicroChipNo",
    key: "MicroChipNo",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_Owner"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.ParticipantNameA : record?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  // {
  //   title: t("common:sself_training__table_table_column_age"),
  //   dataIndex: "CamelAgeName",
  //   key: "CamelAgeName",
  //   render: (text: any, record: any, index: any) => (
  //     <TableGreyText>{text || "-"}</TableGreyText>
  //   ),
  // },
  {
    title: t("common:self_training__table_table_Season"),
    dataIndex: "Season",
    key: "Season",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_table_StatusName"),
    dataIndex: "Status",
    key: "Status",
    render: (text: any, record: any, index: any) =>
      record?.Status === 1 ? (
        <Tooltip placement="top" title={record?.StatusName}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:qualified_camel_deactivate_confirm_text")}
            onConfirm={() => handleQualifiedCamelStatus(record)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.SuccessFilled />
          </Popconfirm>
        </Tooltip>
      ) : (
        <Tooltip placement="top" title={record?.StatusName}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:qualified_camel_activate_confirm_text")}
            onConfirm={() => handleQualifiedCamelStatus(record)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.CloseFilled />
          </Popconfirm>
        </Tooltip>
      ),
  },
  {
    title: t("common:self_training__table_column_source"),
    dataIndex: "Source",
    key: "Source",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
      record?.Source === "DXB" ? (
        <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:qualification_single_delete_confirm_text")}
            onConfirm={() => deleteQualificationById(record?.Id)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.Trash />
          </Popconfirm>
        </Tooltip>
      ) : null,
  },
];

export let qualificationCamelsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:self_training__table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:self_training__table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let bannedCamelsColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleBannedCamelIdClick: any,
  handleDeleteBannedCamel: any
) => [
  {
    title: t("common:banned_camels_table_column_camel_id"),
    dataIndex: "CamelId",
    key: "CamelId",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.CamelNameA : record?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "MicrochipNumber",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:banned_camels_table_column_PeriodFrom"),
    dataIndex: "PeriodFrom",
    key: "PeriodFrom",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:banned_camels_table_column_PeriodTo"),
    dataIndex: "PeriodTo",
    key: "PeriodTo",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:banned_camels_table_column_BanReasonName"),
    dataIndex: "BanReasonName",
    key: "BanReasonName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:banned_camels_table_column_BanReasonDescription"),
    dataIndex: "BanReasonDescription",
    key: "BanReasonDescription",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:banned_camels_table_column_camel_banned"),
    dataIndex: "IsCamelBanned",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsCamelBanned ? <Yes /> : <No />,
  },
  {
    title: t("common:banned_camels_table_column_camel_deleted"),
    dataIndex: "IsDeleted",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsDeleted ? <Deleted /> : <Available />,
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_source"),
    dataIndex: "Source",
    key: "Source",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:banned_camels_table_column_camel_active"),
    dataIndex: "IsActive",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsActive ? <Active /> : <Inactive />,
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.Source === "DXB" ? (
          // && !record?.IsDeleted && record?.IsActive
          <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
            <Buttons.Ghost
              onClick={() => {
                handleBannedCamelIdClick(record.Id);
              }}
            >
              <Icons.EditTwo />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
        record?.Source === "DXB" ? (
          // && !record?.IsDeleted && record?.IsActive
          <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t("common:banned_camel_delete_confirm_text")}
              onConfirm={() => handleDeleteBannedCamel(record?.Id)}
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}
            >
              <Icons.Trash />
            </Popconfirm>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let bannedCamelsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let localCamelsColumns = (
  t: any,
  locale: any,
  pathname: any,
  deleteLocalCamelById: any
) => [
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.CamelNameA : record?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_microchip_number"),
    dataIndex: "MicroChipNo",
    key: "MicroChipNo",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantNumber"),
    dataIndex: "ParticipantNumber",
    key: "ParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.ParticipantNameA : record?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_table_StatusName"),
    dataIndex: "Status",
    key: "Status",
    render: (text: any, record: any, index: any) =>
      text == 1 ? <Active /> : <Inactive />,
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
      record?.Source === "DXB" ? (
        <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:local_camel_single_delete_confirm_text")}
            onConfirm={() => deleteLocalCamelById(record?.Id)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.Trash />
          </Popconfirm>
        </Tooltip>
      ) : null,
  },
];

export let localCamelsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let trophyQualificationColumns = (
  t: any,
  locale: any,
  pathname: any,
  deleteTrophyQualificationById: any,
  handleTrophyQualifiedCamelStatus: any,
  statusUpdateLoader: string,
  handleDocumentAddClick: any,
  handleDocumentViewerClick: any
) => [
  {
    title: t("common:trophy_qualification_table_column_camelId"),
    dataIndex: "Id",
    key: "Id",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.Camel?.Id}</TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Camel?.CamelNameA
          : record?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "MicrochipNumber",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:search_camels_table_column_category"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Events?.EventsNameA
          : record?.Events?.EventsNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Race"),
    dataIndex: "Race",
    key: "Race",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.Race?.RaceNameA : record?.Race?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Track"),
    dataIndex: "Track",
    key: "Track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.Race?.TrackNameA : record?.Race?.TrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_RaceDate"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) =>
      record?.Race?.RaceExecutiondate ? (
        <TableBlackText noWrap={false}>
          {moment(record?.Race?.RaceExecutiondate).format("DD/MM/YYYY") ||
            " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:trophy_qualification_table_column_Round"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Round?.RoundNameA
          : record?.Round?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Status"),
    dataIndex: "IsActive",
    key: "IsActive",
    render: (text: any, record: any, index: any) =>
      record?.Status === 1 ? (
        <Tooltip placement="top" title={record?.StatusName}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:trophy_qualified_deactivate_confirm_text")}
            onConfirm={() => handleTrophyQualifiedCamelStatus(record)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={statusUpdateLoader === "loading"}
          >
            <Icons.SuccessFilled />
          </Popconfirm>
        </Tooltip>
      ) : (
        <Tooltip placement="top" title={record?.StatusName}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:trophy_qualified_activate_confirm_text")}
            onConfirm={() => handleTrophyQualifiedCamelStatus(record)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={statusUpdateLoader === "loading"}
          >
            <Icons.CloseFilled />
          </Popconfirm>
        </Tooltip>
      ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Docs"),
    dataIndex: "Documents",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        <Tooltip placement="top" title={t("common:table_tooltip_add_new")}>
          <Buttons.Ghost onClick={() => handleDocumentAddClick(record?.Id)}>
            <Icons.AddGrid />
          </Buttons.Ghost>
        </Tooltip>
        <Tooltip placement="top" title={t("common:table_tooltip_explore")}>
          <Buttons.Ghost onClick={() => handleDocumentViewerClick(record?.Id)}>
            <Icons.ImportDark />
          </Buttons.Ghost>
        </Tooltip>
      </Space>
    ),
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
      record?.Source === "DXB" ? (
        <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t(
              "common:trophy_qualification_single_delete_confirm_text"
            )}
            onConfirm={() => deleteTrophyQualificationById(record?.IdLong)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.Trash />
          </Popconfirm>
        </Tooltip>
      ) : null,
  },
];

export let trophyQualificationAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let participantsColumns = (
  t: any,
  locale: any,
  handleParticipantIdClick: any
) => [
  {
    title: t("common:participant_table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost
        onClick={() => handleParticipantIdClick(record.Id)}
        style={{ padding: 0 }}
      >
        <TableYellowText>{text}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantTypeName"),
    dataIndex: "ParticipantTypeName",
    key: "ParticipantTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.ParticipantNameA : record?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_RegistrationDate"),
    dataIndex: "RegistrationDate",
    key: "RegistrationDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : null,
  },
  {
    title: t("common:participant_table_column_CountryOfregistrationName"),
    dataIndex: "CountryOfregistrationName",
    key: "CountryOfregistrationName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_ExpiryDate"),
    dataIndex: "ExpiryDate",
    key: "ExpiryDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : null,
  },
  {
    title: t("common:participant_table_column_DOB"),
    dataIndex: "DOB",
    key: "DOB",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : null,
  },
  {
    title: t("common:participant_table_column_NationalityName"),
    dataIndex: "NationalityName",
    key: "NationalityName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_IdNumber"),
    dataIndex: "IdNumber",
    key: "IdNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_IdIssuedCountryName"),
    dataIndex: "IdIssuedCountryName",
    key: "IdIssuedCountryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_Source"),
    dataIndex: "Source",
    key: "Source",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
];

export let participantsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:participant_table_column_Email"),
    dataIndex: "Email",
    key: "Email",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_MobileNumber"),
    dataIndex: "MobileNumber",
    key: "MobileNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:participant_table_column_Id"),
    dataIndex: "Id",
    key: "Id",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>{text || "-"}</TableYellowText>
    ),
  },
];

export let bannedParticipantsColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleEditBannedParticipant: any,
  handleDeleteBannedParticipant: any
) => [
  {
    title: t("common:participant_table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>{text}</TableYellowText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.ParticipantNameA : record?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:banned_camels_table_column_PeriodFrom"),
    dataIndex: "PeriodFrom",
    key: "PeriodFrom",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:banned_camels_table_column_PeriodTo"),
    dataIndex: "PeriodTo",
    key: "PeriodTo",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:banned_camels_table_column_BanReasonName"),
    dataIndex: "BanReasonName",
    key: "BanReasonName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:banned_camels_table_column_BanReasonDescription"),
    dataIndex: "BanReasonDescription",
    key: "BanReasonDescription",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:banned_camels_table_column_camel_deleted"),
    dataIndex: "IsDeleted",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsDeleted ? <Deleted /> : <Available />,
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_source"),
    dataIndex: "Source",
    key: "Source",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:banned_camels_table_column_camel_active"),
    dataIndex: "IsActive",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsActive ? <Active /> : <Inactive />,
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.Source === "DXB" ? (
          <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
            <Buttons.Ghost
              onClick={() => {
                handleEditBannedParticipant(record);
              }}
            >
              <Icons.EditTwo />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
        record?.Source === "DXB" ? (
          <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t("common:banned_participant_delete_confirm_text")}
              onConfirm={() => handleDeleteBannedParticipant(record)}
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}
            >
              <Icons.Trash />
            </Popconfirm>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let bannedParticipantsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:participant_table_column_Id"),
    dataIndex: "ParticipantNumber",
    key: "ParticipantNumber",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>{text || "-"}</TableYellowText>
    ),
  },
];

export let tarsisAppointmensColumns = (
  t: any,
  locale: any,
  pathname: string,
  handleSkippedTarsisAppointment: any,
  handleADChipUpdate: any,
  handleADInvoiceUpdate: any
) => [
  {
    title: t("common:tarsis_appointment_table_column_AppointmentReference"),
    dataIndex: "AppointmentReference",
    key: "AppointmentReference",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>{text}</TableYellowText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_AppointmentDate"),
    dataIndex: "AppointmentDate",
    key: "AppointmentDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:participant_table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "ParticipantName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Participant?.ParticipantNameA
          : record?.Participant?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>
        {record?.Participant?.DisplayParticipantNumber}
      </TableYellowText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_CamelName"),
    dataIndex: "CamelName",
    key: "CamelName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_AgeName"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_GenderName"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_Location"),
    dataIndex: "Location",
    key: "Location",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Location?.CamelTrackNameA
          : record?.Location?.CamelTrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_Amount"),
    dataIndex: "Amount",
    key: "Amount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "0.00"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_AdjustedAmount"),
    dataIndex: "AdjustedAmount",
    key: "AdjustedAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "0.00"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_SourceApplicationString"),
    dataIndex: "SourceApplicationString",
    key: "SourceApplicationString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_PaymentTypeString"),
    dataIndex: "PaymentTypeString",
    key: "PaymentTypeString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_TarseesStatusName"),
    dataIndex: "TarseesStatusName",
    key: "TarseesStatusName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_PaymentStatusString"),
    dataIndex: "PaymentStatusString",
    key: "PaymentStatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_PaidDate"),
    dataIndex: "PaidDate",
    key: "PaidDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:tarsis_appointment_table_column_ADCamelId"),
    dataIndex: "ADCamelId",
    key: "ADCamelId",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_MicrochipNumber"),
    dataIndex: "MicrochipNumber",
    key: "MicrochipNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_ChipInsertedDate"),
    dataIndex: "ChipInsertedDate",
    key: "ChipInsertedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: "",
    dataIndex: "Action",
    key: "Action",
    render: (text: any, record: any, index: any) => {
      return (
        <Fragment>
          {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
          record?.TarseesStatus === 2 &&
          dayjs().isAfter(dayjs(record?.AppointmentDate)) ? (
            <Tooltip
              placement="top"
              title={t("common:table_tooltip_update_skipped_appointments")}
            >
              <Buttons.Ghost
                onClick={() => {
                  handleSkippedTarsisAppointment(record);
                }}
              >
                <Icons.SkippedAppointment />
              </Buttons.Ghost>
            </Tooltip>
          ) : null}
          {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
          ((record?.TarseesStatus === 2 &&
            dayjs().isBefore(dayjs(record?.AppointmentDate))) ||
            (record?.TarseesStatus === 4 && _.isNull(record?.ADCamelId))) ? (
            <Tooltip
              placement="top"
              title={t("common:table_tooltip_update_ad_invoice")}
            >
              <Buttons.Ghost
                onClick={() => {
                  handleADInvoiceUpdate(record);
                }}
              >
                <Icons.ADInvoice />
              </Buttons.Ghost>
            </Tooltip>
          ) : null}
          {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
          record?.TarseesStatus === 5 &&
          !_.isNull(record?.ADCamelId) ? (
            <Tooltip
              placement="top"
              title={t("common:table_tooltip_update_ad_chip")}
            >
              <Buttons.Ghost
                onClick={() => {
                  handleADChipUpdate(record);
                }}
              >
                <Icons.ADChip />
              </Buttons.Ghost>
            </Tooltip>
          ) : null}
        </Fragment>
      );
    },
  },
];

export let tarsisAppointmensAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:tarsis_appointment_table_column_ChipInsertedBy"),
    dataIndex: "ChipInsertedBy",
    key: "ChipInsertedBy",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>{text || "-"}</TableYellowText>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_CreatedDate"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let tarsisManageScheduleColumns = (
  t: any,
  locale: any,
  pathname: any,
  updateTarsisScheduleById: any,
  updateTarsisStatus: any
) => [
  {
    title: t("common:tarsis_manage_schedule_table_column_ScheduleDescription"),
    dataIndex: "ScheduleDescription",
    key: "ScheduleDescription",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_manage_schedule_table_column_ScheduleDate"),
    dataIndex: "ScheduleDate",
    key: "ScheduleDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:tarsis_manage_schedule_table_column_StartTimeString"),
    dataIndex: "StartTimeString",
    key: "StartTimeString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_manage_schedule_table_column_EndTimeString"),
    dataIndex: "EndTimeString",
    key: "EndTimeString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_manage_schedule_table_column_Location"),
    dataIndex: "Location",
    key: "Location",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Location?.CamelTrackNameA
          : record?.Location?.CamelTrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_manage_schedule_table_column_Amount"),
    dataIndex: "Amount",
    key: "Amount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_manage_schedule_table_column_AllowedAgeString"),
    dataIndex: "AllowedAgeString",
    key: "AllowedAgeString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {replaceSemicolonAndRemoveLastComma(text) || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tarsis_manage_schedule_table_column_IsActive"),
    dataIndex: "IsActive",
    key: "IsActive",
    align: "center",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") ? (
        <Buttons.Ghost onClick={() => updateTarsisStatus(record?.Id)}>
          {record?.IsActive ? <Icons.SuccessFilled /> : <Icons.CloseFilled />}
        </Buttons.Ghost>
      ) : null,
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
        <Buttons.Ghost onClick={() => updateTarsisScheduleById(record?.Id)}>
          <Icons.EditTwo />
        </Buttons.Ghost>
      </Tooltip>
    ),
  },
];

export let tarsisLocationColumns = (t: any, locale: any) => [
  {
    title: t("common:participant_table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>{text}</TableYellowText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantTypeName"),
    dataIndex: "ParticipantTypeName",
    key: "ParticipantTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantName"),
    dataIndex: "ParticipantName",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t(
      "common:tarsis_manage_schedule_table_column_AllowedLocationString"
    ),
    dataIndex: "AllowedLocationString",
    key: "AllowedLocationString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {replaceSemicolonAndRemoveLastComma(text) || "-"}
      </TableBlackText>
    ),
  },
];

export let proofingRequestColumns = (
  t: any,
  locale: any,
  handleCamelCountClick: any,
  handleProofingRequestCancel: any
) => [
  {
    title: t("common:proofing_request_table_column_ProofingRefernce"),
    dataIndex: "ProofingRefernce",
    key: "ProofingRefernce",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>{text}</TableYellowText>
    ),
  },
  {
    title: t("common:proofing_request_table_column_ProofTypeString"),
    dataIndex: "ProofType",
    key: "ProofType",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{proofingType(text, t)}</TableBlackText>
    ),
  },

  {
    title: t("common:participant_table_column_ParticipantNumber"),
    dataIndex: "ParticipantNumber",
    key: "ParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableYellowText>
        {record?.Participant?.ParticipantNumber}
      </TableYellowText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "ParticipantName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Participant?.ParticipantNameA || "-"
          : record?.Participant?.ParticipantNameE ||
            record?.Participant?.ParticipantNameA ||
            "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:proofing_request_table_column_CamelCount"),
    dataIndex: "CamelCount",
    key: "CamelCount",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost
        onClick={() =>
          handleCamelCountClick({
            proofingType: record?.ProofType,
            appointmentDate: moment(record?.AppointmentDate).format(
              "YYYY-MM-DD"
            ),
            appointmentTime: moment(
              moment().format("YYYY-MM-DD") + " " + record?.AppointmentTime
            ).format("HH:mm"),
            participantId: record?.Participant?.Id,
          })
        }
        style={{ padding: 0 }}
      >
        <TableYellowText>{text}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:tarsis_appointment_table_column_AppointmentDate"),
    dataIndex: "AppointmentDate",
    key: "AppointmentDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:proofing_request_table_column_AppointmentTime"),
    dataIndex: "AppointmentTime",
    key: "AppointmentTime",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(
          _.trimStart("SupportServices/ProofingMaster", "/"),
          "Edit"
        ) ? (
          <Tooltip placement="top" title={t("common:table_tooltip_print")}>
            <Buttons.Ghost onClick={() => {}}>
              <Icons.Print />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(
          _.trimStart("SupportServices/ProofingMaster", "/"),
          "Delete"
        ) ? (
          <Tooltip placement="top" title={t("common:table_tooltip_cancel")}>
            <Buttons.Ghost
              onClick={() =>
                handleProofingRequestCancel({
                  ProofType: record?.ProofType,
                  AppointmentDate: moment(record?.AppointmentDate).format(
                    "YYYY-MM-DD"
                  ),
                  AppointmentTime: moment(
                    moment().format("YYYY-MM-DD") +
                      " " +
                      record?.AppointmentTime
                  ).format("HH:mm"),
                  ParticipantId: record?.Participant?.Id,
                })
              }
            >
              <Icons.CloseCircle />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let proofingRequestAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:proofing_request_table_column_CancelledBy"),
    dataIndex: "CancelledBy",
    key: "CancelledBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:proofing_request_table_column_CancelledDate"),
    dataIndex: "CancelledDate",
    key: "CancelledDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let proofingCamelsColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Camel?.CamelNameA
          : record?.Camel?.CamelNameE || record?.Camel?.CamelNameA || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.MicrochipNumber}
      </TableBlackText>
    ),
  },
];

export let transferRequestColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleVerificationClick: any,
  handleRejectClick: any
) => [
  {
    title: t("common:transfer_request_table_column_RequestReferenceNumber"),
    dataIndex: "RequestReferenceNumber",
    key: "RequestReferenceNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_TransferTypeName"),
    dataIndex: "TransferTypeName",
    key: "TransferTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_RequestTypeName"),
    dataIndex: "RequestTypeName",
    key: "RequestTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_RequestDate"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:transfer_request_table_column_FromParticipant"),
    dataIndex: "FromParticipant",
    key: "FromParticipant",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.FromParticipant?.ParticipantNameA
          : record?.FromParticipant?.ParticipantNameE ||
            record?.FromParticipant?.ParticipantNameA ||
            "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_FromParticipantNumber"),
    dataIndex: "FromParticipantNumber",
    key: "FromParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.FromParticipant?.DisplayParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_ToParticipant"),
    dataIndex: "ToParticipant",
    key: "ToParticipant",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.ToParticipant?.ParticipantNameA
          : record?.ToParticipant?.ParticipantNameE ||
            record?.ToParticipant?.ParticipantNameA ||
            "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_ToParticipantNumber"),
    dataIndex: "ToParticipantNumber",
    key: "ToParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ToParticipant?.DisplayParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Camel?.CamelNameA
          : record?.Camel?.CamelNameE || record?.Camel?.CamelNameA || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.MicrochipNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_NewCamelName"),
    dataIndex: "NewCamelName",
    key: "NewCamelName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_RequestStatusName"),
    dataIndex: "RequestStatusName",
    key: "RequestStatusName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Docs"),
    dataIndex: "Documents",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        <Tooltip placement="top" title={t("common:table_tooltip_explore")}>
          <Icons.ImportDark />
        </Tooltip>
      </Space>
    ),
  },
  {
    title: "",
    dataIndex: "Action",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        (record?.RequestStatus === 1 || record?.RequestStatus === 2) ? (
          <Tooltip placement="top" title={t("common:table_tooltip_reject")}>
            <Buttons.Ghost
              onClick={() => {
                handleRejectClick(record?.Id);
              }}
            >
              <Icons.Reject />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.RequestStatus === 2 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_verify")}>
            <Buttons.Ghost
              onClick={() => {
                handleVerificationClick(record?.Id);
              }}
            >
              <Icons.Verify />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.RequestStatus === 6 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_reject")}>
            <Buttons.Ghost
              onClick={() => {
                handleRejectClick(record?.Id);
              }}
            >
              <Icons.Reject />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let transferRequestAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:transfer_request_table_column_Age"),
    dataIndex: "Age",
    key: "Age",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_ApprovedDate"),
    dataIndex: "ApprovedDate",
    key: "ApprovedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.GenderName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_VerifiedDate"),
    dataIndex: "VerifiedDate",
    key: "VerifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let renewalRequestColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleVerify: any,
  handleReject: any
) => [
  {
    title: t("common:renewal_request_table_column_RenewalReference"),
    dataIndex: "RenewalReference",
    key: "RenewalReference",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_RequestedDate"),
    dataIndex: "RequestedDate",
    key: "RequestedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:renewal_request_table_column_Participant"),
    dataIndex: "Participant",
    key: "Participant",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Participant?.ParticipantNameA
          : record?.Participant?.ParticipantNameE ||
            record?.Participant?.ParticipantNameA ||
            "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_ParticipantNumber"),
    dataIndex: "ParticipantNumber",
    key: "ParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Participant?.DisplayParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_Fees"),
    dataIndex: "Fees",
    key: "Fees",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {t("common:price_text_with_value", {
          price: removeZeroAfterDecimal(text),
        })}
      </TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_PaymentStatusString"),
    dataIndex: "PaymentStatusString",
    key: "PaymentStatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_RenewalStatusString"),
    dataIndex: "RenewalStatusString",
    key: "RenewalStatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_PaymentReferenceNumber"),
    dataIndex: "PaymentReferenceNumber",
    key: "PaymentReferenceNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_VerifiedBy"),
    dataIndex: "VerifiedBy",
    key: "VerifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_VerifiedDate"),
    dataIndex: "VerifiedDate",
    key: "VerifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:renewal_request_table_column_Comments"),
    dataIndex: "Comments",
    key: "Comments",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.RenewalStatus == 2 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_verify")}>
            <Buttons.Ghost onClick={() => handleVerify(record?.RenewalId)}>
              <Icons.CircleTick />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.RenewalStatus == 2 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_reject")}>
            <Buttons.Ghost onClick={() => handleReject(record)}>
              <Icons.Reject />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let renewalRequestAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:renewal_request_table_column_PaidDate"),
    dataIndex: "PaidDate",
    key: "PaidDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let camelAgeBreedCheckColumns = (
  t: any,
  locale: any,
  pathname: any,
  type: string,
  cancelAgeBreedCheckRequest: any,
  blockUnblockAgeBreedCheckRequest: any,
  holdUnHoldAgeBreedCheckRequest: any,
  handleApplicationNoClick: any,
  handleDocumentAddClick: any,
  handleDocumentViewerClick: any
) => [
  {
    title: t("common:age_breed_check_table_column_ApplicationNo"),
    dataIndex: "ApplicationNo",
    key: "ApplicationNo",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost
        onClick={() =>
          useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit")
            ? handleApplicationNoClick(record?.Id)
            : null
        }
        style={{ padding: 0 }}
      >
        <TableYellowText>{text}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:search_camels_table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.CamelNameA || record?.CamelNameE
          : record?.CamelNameE || record?.CamelNameA || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_MicroChipNo"),
    dataIndex: "MicroChipNo",
    key: "MicroChipNo",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CamelAgeName"),
    dataIndex: "CamelAgeName",
    key: "CamelAgeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  // {
  //   title: t("common:age_breed_check_table_column_CamelCategoryName"),
  //   dataIndex: "CamelCategoryName",
  //   key: "CamelCategoryName",
  //   render: (text: any, record: any, index: any) => (
  //     <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
  //   ),
  // },
  {
    title: t("common:age_breed_check_table_column_DisplayParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Owner"),
    dataIndex: locale === "ar" ? "ParticipantA" : "ParticipantE",
    key: "participant",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.ParticipantNameA : record?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer_number"),
    dataIndex: "DisplayTrainerNumber",
    key: "DisplayTrainerNumber",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer"),
    dataIndex: locale === "ar" ? "TrainerNameA" : "TrainerNameE",
    key: "trainer",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.TrainerNameA || record?.TrainerNameE || "-"
          : record?.TrainerNameE || record?.TrainerNameA || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_InitialDecisionName"),
    dataIndex: "InitialDecisionName",
    key: "InitialDecisionName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_FinalDecisionName"),
    dataIndex: "FinalDecisionName",
    key: "FinalDecisionName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_IsAppointmentRequired"),
    dataIndex: "IsAppointmentRequired",
    key: "IsAppointmentRequired",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsAppointmentRequired ? <Yes /> : <No />,
  },
  {
    title: t("common:age_breed_check_table_column_CamelStatusName"),
    dataIndex: "CamelStatusName",
    key: "CamelStatusName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_HoldResult"),
    dataIndex: "HoldResult",
    key: "HoldResult",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.HoldResult ? <Yes /> : <No />,
  },
  {
    title: t("common:age_breed_check_table_column_InProgressResultsCount"),
    dataIndex: "InProgressResultsCount",
    key: "InProgressResultsCount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || 0}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_StatusName"),
    dataIndex: "StatusName",
    key: "StatusName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Docs"),
    dataIndex: "Documents",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        <Tooltip placement="top" title={t("common:table_tooltip_add_new")}>
          <Buttons.Ghost onClick={() => handleDocumentAddClick(record?.Id)}>
            <Icons.AddGrid />
          </Buttons.Ghost>
        </Tooltip>
        <Tooltip placement="top" title={t("common:table_tooltip_explore")}>
          <Buttons.Ghost onClick={() => handleDocumentViewerClick(record?.Id)}>
            <Icons.ImportDark />
          </Buttons.Ghost>
        </Tooltip>
      </Space>
    ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.Status !== 3 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_cancel")}>
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t("common:age_breed_check_cancel_confirm_text", {
                type: type,
              })}
              onConfirm={() => cancelAgeBreedCheckRequest(record?.Id)}
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}
            >
              <Icons.Cancel />
            </Popconfirm>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.Status !== 3 ? (
          <Fragment>
            {record?.IsBlocked ? (
              <Tooltip
                placement="top"
                title={t("common:table_tooltip_unblock")}
              >
                <Popconfirm
                  placement="bottom"
                  title={t("common:popup_confirm_alert_text")}
                  description={t(
                    "common:age_breed_check_unblock_confirm_text",
                    {
                      type: type,
                    }
                  )}
                  onConfirm={() =>
                    blockUnblockAgeBreedCheckRequest(record?.Id, "False")
                  }
                  okText={t("common:popup_confirm_ok_text")}
                  cancelText={t("common:popup_confirm_cancel_text")}
                  loading={false}
                >
                  <Icons.UnBlock />
                </Popconfirm>
              </Tooltip>
            ) : (
              <Tooltip placement="top" title={t("common:table_tooltip_block")}>
                <Popconfirm
                  placement="bottom"
                  title={t("common:popup_confirm_alert_text")}
                  description={t("common:age_breed_check_block_confirm_text", {
                    type: type,
                  })}
                  onConfirm={() =>
                    blockUnblockAgeBreedCheckRequest(record?.Id, "True")
                  }
                  okText={t("common:popup_confirm_ok_text")}
                  cancelText={t("common:popup_confirm_cancel_text")}
                  loading={false}
                >
                  <Icons.Block />
                </Popconfirm>
              </Tooltip>
            )}
          </Fragment>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.Status !== 3 ? (
          <Fragment>
            {record?.HoldResult ? (
              <Tooltip placement="top" title={t("common:table_tooltip_unhold")}>
                <Popconfirm
                  placement="bottom"
                  title={t("common:popup_confirm_alert_text")}
                  description={t("common:age_breed_check_unhold_confirm_text", {
                    type: type,
                  })}
                  onConfirm={() =>
                    holdUnHoldAgeBreedCheckRequest(record?.Id, "False")
                  }
                  okText={t("common:popup_confirm_ok_text")}
                  cancelText={t("common:popup_confirm_cancel_text")}
                  loading={false}
                >
                  <Icons.UnHold />
                </Popconfirm>
              </Tooltip>
            ) : (
              <Tooltip placement="top" title={t("common:table_tooltip_hold")}>
                <Popconfirm
                  placement="bottom"
                  title={t("common:popup_confirm_alert_text")}
                  description={t("common:age_breed_check_hold_confirm_text", {
                    type: type,
                  })}
                  onConfirm={() =>
                    holdUnHoldAgeBreedCheckRequest(record?.Id, "True")
                  }
                  okText={t("common:popup_confirm_ok_text")}
                  cancelText={t("common:popup_confirm_cancel_text")}
                  loading={false}
                >
                  <Icons.Hold />
                </Popconfirm>
              </Tooltip>
            )}
          </Fragment>
        ) : null}
      </Space>
    ),
  },
];

export let camelAgeBreedCheckAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:age_breed_check_table_column_ContactNo"),
    dataIndex: "ContactNo",
    key: "ContactNo",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CountryOfregistrationName"),
    dataIndex: "CountryOfregistrationName",
    key: "CountryOfregistrationName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NationalityName"),
    dataIndex: "NationalityName",
    key: "NationalityName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_ParticipantTypeName"),
    dataIndex: "ParticipantTypeName",
    key: "ParticipantTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_RequestedBy"),
    dataIndex: "RequestedBy",
    key: "RequestedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_RequestedDate"),
    dataIndex: "RequestedDate",
    key: "RequestedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:age_breed_check_table_column_RequestComment"),
    dataIndex: "RequestComment",
    key: "RequestComment",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_track"),
    dataIndex: locale === "ar" ? "TrackNameA" : "TrackNameE",
    key: "track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.TrackNameA : record?.TrackNameE}
      </TableBlackText>
    ),
  },
];

export let camelAgeBreedCheckAppointmentsColumns = (
  t: any,
  locale: any,
  cancelAgeCheckAppointment: any,
  markAttendance: any
) => [
  {
    title: t("common:age_breed_check_table_column_ContactPerson"),
    dataIndex: "ContactPerson",
    key: "ContactPerson",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_ContactNumber"),
    dataIndex: "ContactNumber",
    key: "ContactNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_StatusName"),
    dataIndex: "StatusName",
    key: "StatusName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_AppointmentDate"),
    dataIndex: "AppointmentDate",
    key: "AppointmentDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:age_breed_check_table_column_AttendedDate"),
    dataIndex: "AttendedDate",
    key: "AttendedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:age_breed_check_table_column_Comments"),
    dataIndex: "Comments",
    key: "Comments",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CreatedBy"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CreatedDate"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.Status === 3 ? (
        <TableBlackText noWrap={false}>{record?.StatusName}</TableBlackText>
      ) : (
        <Space size={"middle"}>
          <Tooltip
            placement="top"
            title={t("common:table_tooltip_mark_attendance")}
          >
            <Buttons.Ghost
              onClick={() => {
                markAttendance(record?.Id);
              }}
            >
              <Icons.CircleTick />
            </Buttons.Ghost>
          </Tooltip>
          <Tooltip placement="top" title={t("common:table_tooltip_cancel")}>
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t(
                "common:age_breed_check_appointments_cancel_confirm_text"
              )}
              onConfirm={() =>
                cancelAgeCheckAppointment(record?.Id, record?.CheckId)
              }
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}
            >
              <Icons.Cancel />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
  },
];

export let camelAgeBreedCheckAppointmentsAdditionalColumns = (
  t: any,
  locale: any
) => [
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let camelAgeBreedCheckInProgressResultsColumns = (
  t: any,
  locale: any
) => [
  {
    title: t("common:age_breed_check_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Event?.EventsNameA
          : record?.RegistartionDetails?.Event?.EventsNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Races"),
    dataIndex: "Races",
    key: "Races",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Races?.RaceNameA
          : record?.RegistartionDetails?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Round"),
    dataIndex: "Round",
    key: "Round",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Round?.RoundNameA
          : record?.RegistartionDetails?.Round?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_DisplayRaceExecutionDate"),
    dataIndex: "DisplayRaceExecutionDate",
    key: "DisplayRaceExecutionDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Races?.DisplayRaceExecutionDate || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_Participant"),
    dataIndex: "Participant",
    key: "Participant",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Participants?.ParticipantNameA
          : record?.RegistartionDetails?.Participants?.ParticipantNameE ||
            record?.RegistartionDetails?.Participants?.ParticipantNameA ||
            "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_ParticipantNumber"),
    dataIndex: "ParticipantNumber",
    key: "ParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Participants?.DisplayParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Rank"),
    dataIndex: "Rank",
    key: "Rank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Rank || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_StatusString"),
    dataIndex: "StatusString",
    key: "StatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CashStatusString"),
    dataIndex: "CashStatusString",
    key: "CashStatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NonCashStatusString"),
    dataIndex: "NonCashStatusString",
    key: "NonCashStatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
];

export let bannedParticipantDashboardColumns = (t: any, locale: any) => [
  {
    title: t("common:trophy_qualification_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{record?.EventName}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_RaceDate"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) =>
      record?.RaceDate ? (
        <TableBlackText noWrap={false}>
          {moment(record?.RaceDate).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:trophy_qualification_table_column_Track"),
    dataIndex: "Track",
    key: "Track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{record?.Track}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Round"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RoundSerialNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_participant_number"),
    dataIndex: "participant_number",
    key: "participant_number",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.ParticipantNumber}</TableGreyText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_participant_name"),
    dataIndex: "participant_name",
    key: "participant_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{record?.ParticipantName}</TableBlackText>
    ),
  },
];

export let bannedCamelDashboardColumns = (t: any, locale: any) => [
  {
    title: t("common:trophy_qualification_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{record?.EventName}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_RaceDate"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) =>
      record?.RaceDate ? (
        <TableBlackText noWrap={false}>
          {moment(record?.RaceDate).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:trophy_qualification_table_column_Track"),
    dataIndex: "Track",
    key: "Track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{record?.Track}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Round"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{record?.RoundName}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:dashboard_card_renewal_requests_table_column_camel_name"),
    dataIndex: "CamelName",
    key: "CamelName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNo",
    key: "MicrochipNo",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.MicrochipNo}</TableGreyText>
    ),
  },
];

export let eventsColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleEventNameClick: any,
  handleEditEvent: any,
  deleteEvent: any
) => [
  {
    title: t("common:events_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost onClick={() => handleEventNameClick(record)}>
        <TableYellowText>
          {locale === "ar" ? record?.EventsNameA : record?.EventsNameE}
        </TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:events_table_column_Season"),
    dataIndex: "Season",
    key: "Season",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text || "-"}</TableGreyText>
    ),
  },
  {
    title: t("common:events_table_column_StartDate"),
    dataIndex: "StartDate",
    key: "StartDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_EndDate"),
    dataIndex: "EndDate",
    key: "EndDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_EventTypeName"),
    dataIndex: "EventTypeName",
    key: "EventTypeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text || "-"}</TableGreyText>
    ),
  },
  {
    title: t("common:events_table_column_EventStatusName"),
    dataIndex: "EventStatusName",
    key: "EventStatusName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_IsMultiRegistration"),
    dataIndex: "IsMultiRegistration",
    key: "IsMultiRegistration",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsMultiRegistration ? <Yes /> : <No />,
  },
  {
    title: t("common:events_table_column_AccountCode"),
    dataIndex: "AccountCode",
    key: "AccountCode",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text || "-"}</TableGreyText>
    ),
  },
  {
    title: t("common:events_table_column_LocalRegistrationOnly"),
    dataIndex: "LocalRegistrationOnly",
    key: "LocalRegistrationOnly",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.LocalRegistrationOnly ? <Yes /> : <No />,
  },
  {
    title: t("common:events_table_column_TransferVerificationRequired"),
    dataIndex: "TransferVerificationRequired",
    key: "TransferVerificationRequired",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.TransferVerificationRequired ? <Yes /> : <No />,
  },
  {
    title: t("common:events_table_column_NumberOfRaces"),
    dataIndex: "NumberOfRaces",
    key: "NumberOfRaces",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "0"}</TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") ? (
          <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
            <Buttons.Ghost
              onClick={() => {
                handleEditEvent(record);
              }}
            >
              <Icons.EditTwo />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
        record?.NumberOfRaces <= 0 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t("common:events_delete_confirm_text")}
              onConfirm={() => deleteEvent(record?.Id)}
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}
            >
              <Icons.Trash />
            </Popconfirm>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let eventsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:events_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let racesColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleRaceNameClick: any,
  handleEditRace: any,
  handleViewRace: any,
  handleCloseRace: any,
  handleOpenRace: any,
  handleShowHideRace: any,
  handleCancelRace: any,
  handleDeleteRace: any
) => [
  {
    title: t("common:races_table_column_Race"),
    dataIndex: "Race",
    key: "Race",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost onClick={() => handleRaceNameClick(record)}>
        <TableYellowText>
          {locale === "ar" ? record?.RaceNameA : record?.RaceNameE}
        </TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:races_table_column_RaceExecutiondate"),
    dataIndex: "RaceExecutiondate",
    key: "RaceExecutiondate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:races_table_column_Track"),
    dataIndex: "Track",
    key: "Track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.TrackNameA : record?.TrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_category"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text || "-"}</TableGreyText>
    ),
  },
  {
    title: t("common:races_table_column_TimingName"),
    dataIndex: "TimingName",
    key: "TimingName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_Distance"),
    dataIndex: "Distance",
    key: "Distance",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_Status"),
    dataIndex: "IsActive",
    key: "IsActive",
    align: "center",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") ? (
        <Fragment>
          {record?.Status === 1 ? (
            <Tooltip placement="top" title={record?.StatusName}>
              <Buttons.Ghost onClick={() => handleOpenRace(record)}>
                <Icons.StatusPaused />
              </Buttons.Ghost>
            </Tooltip>
          ) : record?.Status === 2 ? (
            <Tooltip placement="top" title={record?.StatusName}>
              <Buttons.Ghost onClick={() => handleCloseRace(record)}>
                <Icons.SuccessFilled />
              </Buttons.Ghost>
            </Tooltip>
          ) : record?.Status === 3 ? (
            <Tooltip placement="top" title={record?.StatusName}>
              <Buttons.Ghost onClick={() => handleOpenRace(record)}>
                <Icons.CloseFilled />
              </Buttons.Ghost>
            </Tooltip>
          ) : record?.Status === 4 ? (
            <Tooltip placement="top" title={record?.StatusName}>
              <Buttons.Ghost onClick={() => handleOpenRace(record)}>
                <Icons.ExclamationSolid />
              </Buttons.Ghost>
            </Tooltip>
          ) : (
            <TableGreyText>{record?.StatusName || "-"}</TableGreyText>
          )}
        </Fragment>
      ) : null,
  },
  {
    title: t("common:races_table_column_RegStartDate"),
    dataIndex: "RegStartDate",
    key: "RegStartDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY hh:mm A") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_RegEndDate"),
    dataIndex: "RegEndDate",
    key: "RegEndDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY hh:mm A") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_MobRegStatus"),
    dataIndex: "MobRegStatus",
    key: "MobRegStatus",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.MobileRegistrationStatus === 1 ? (
        <Tooltip placement="top" title={record?.MobileRegistrationStatusName}>
          <Icons.StatusPaused />
        </Tooltip>
      ) : record?.MobileRegistrationStatus === 2 ? (
        <Tooltip placement="top" title={record?.MobileRegistrationStatusName}>
          <Icons.SuccessFilled />
        </Tooltip>
      ) : (
        <Tooltip placement="top" title={record?.MobileRegistrationStatusName}>
          <Icons.CloseFilled />
        </Tooltip>
      ),
  },
  {
    title: t("common:races_table_column_IsHidden"),
    dataIndex: "IsHidden",
    key: "IsHidden",
    align: "center",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") ? (
        <Buttons.Ghost onClick={() => handleShowHideRace(record)}>
          {record?.IsHidden ? <Icons.CloseFilled /> : <Icons.SuccessFilled />}
        </Buttons.Ghost>
      ) : null,
  },
  {
    title: t("common:races_table_column_NumberOfWinners"),
    dataIndex: "NumberOfWinners",
    key: "NumberOfWinners",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_NumberOfRounds"),
    dataIndex: "NumberOfRounds",
    key: "NumberOfRounds",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_FineAmount"),
    dataIndex: "FineAmount",
    key: "FineAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "View") &&
        (record?.Status === 3 || record?.Status === 4) ? (
          <Tooltip placement="top" title={t("common:table_tooltip_view")}>
            <Buttons.Ghost
              onClick={() => {
                handleViewRace(record);
              }}
            >
              <Icons.Eye />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.Status !== 3 &&
        record?.Status !== 4 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
            <Buttons.Ghost
              onClick={() => {
                handleEditRace(record);
              }}
            >
              <Icons.EditTwo />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        (record?.Status === 1 || record?.Status === 2) ? (
          <Tooltip placement="top" title={t("common:table_tooltip_cancel")}>
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t("common:races_cancel_confirm_text")}
              onConfirm={() => handleCancelRace(record)}
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}
            >
              <Icons.CloseCircle />
            </Popconfirm>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
        record?.NumberOfRounds <= 0 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t("common:races_delete_confirm_text")}
              onConfirm={() => handleDeleteRace(record)}
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}
            >
              <Icons.Trash />
            </Popconfirm>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let racesAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:events_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_MinimumRequiredRegistartion"),
    dataIndex: "MinimumRequiredRegistartion",
    key: "MinimumRequiredRegistartion",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let roundsColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleEditRound: any,
  handleOpenRound: any,
  handleCloseRound: any,
  handleShowHideRound: any,
  handleCancelRound: any,
  handleDeleteRound: any,
  handleEnableDisableVoteForRound: any,
  handleViewRound: any
) => [
  {
    title: t("common:rounds_table_column_Round"),
    dataIndex: "RoundName",
    key: "RoundName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RoundNameA : record?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_SerailNumber"),
    dataIndex: "SerailNumber",
    key: "SerailNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_CategoryName"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text || " - "}</TableGreyText>
    ),
  },
  {
    title: t("common:rounds_table_column_GenderName"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_IsSelfTrained"),
    dataIndex: "IsSelfTrained",
    key: "IsSelfTrained",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsSelfTrained ? <Yes /> : <No />,
  },
  {
    title: t("common:rounds_table_column_IsLocalCamel"),
    dataIndex: "IsLocalCamel",
    key: "IsLocalCamel",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsLocalCamel ? <Yes /> : <No />,
  },
  {
    title: t("common:rounds_table_column_Status"),
    dataIndex: "Status",
    key: "Status",
    align: "center",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") ? (
        <Fragment>
          {record?.Status === 1 ? (
            <Tooltip placement="top" title={record?.StatusName}>
              <Buttons.Ghost onClick={() => handleOpenRound(record)}>
                <Icons.StatusPaused />
              </Buttons.Ghost>
            </Tooltip>
          ) : record?.Status === 2 ? (
            <Tooltip placement="top" title={record?.StatusName}>
              <Buttons.Ghost onClick={() => handleCloseRound(record)}>
                <Icons.SuccessFilled />
              </Buttons.Ghost>
            </Tooltip>
          ) : record?.Status === 3 ? (
            <Tooltip placement="top" title={record?.StatusName}>
              <Buttons.Ghost onClick={() => handleOpenRound(record)}>
                <Icons.CloseFilled />
              </Buttons.Ghost>
            </Tooltip>
          ) : record?.Status === 4 ? (
            <Tooltip placement="top" title={record?.StatusName}>
              <Buttons.Ghost onClick={() => handleOpenRound(record)}>
                <Icons.ExclamationSolid />
              </Buttons.Ghost>
            </Tooltip>
          ) : (
            <TableGreyText>{record?.StatusName || "-"}</TableGreyText>
          )}
        </Fragment>
      ) : null,
  },
  {
    title: t("common:rounds_table_column_MobRegStatus"),
    dataIndex: "MobRegStatus",
    key: "MobRegStatus",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.MobileRegistrationStatus === 1 ? (
        <Tooltip placement="top" title={record?.MobileRegistrationStatusName}>
          <Icons.StatusPaused />
        </Tooltip>
      ) : record?.MobileRegistrationStatus === 2 ? (
        <Tooltip placement="top" title={record?.MobileRegistrationStatusName}>
          <Icons.SuccessFilled />
        </Tooltip>
      ) : (
        <Tooltip placement="top" title={record?.MobileRegistrationStatusName}>
          <Icons.CloseFilled />
        </Tooltip>
      ),
  },
  {
    title: t("common:rounds_table_column_IsHidden"),
    dataIndex: "IsHidden",
    key: "IsHidden",
    align: "center",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") ? (
        <Buttons.Ghost onClick={() => handleShowHideRound(record)}>
          {record?.IsHidden ? <Icons.CloseFilled /> : <Icons.SuccessFilled />}
        </Buttons.Ghost>
      ) : null,
  },
  {
    title: t("common:rounds_table_column_IsVoteAllowed"),
    dataIndex: "IsVoteAllowed",
    key: "IsVoteAllowed",
    align: "center",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") ? (
        <Buttons.Ghost onClick={() => handleEnableDisableVoteForRound(record)}>
          {record?.IsVoteAllowed ? (
            <Icons.SuccessFilled />
          ) : (
            <Icons.CloseFilled />
          )}
        </Buttons.Ghost>
      ) : null,
  },
  {
    title: t("common:rounds_table_column_TrophyQualificationRequired"),
    dataIndex: "TrophyQualificationRequired",
    key: "TrophyQualificationRequired",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.TrophyQualificationRequired ? <Yes /> : <No />,
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "View") &&
        (record.Status === 3 || record.Status === 4) ? (
          <Tooltip placement="top" title={t("common:table_tooltip_view")}>
            <Buttons.Ghost
              onClick={() => {
                handleViewRound(record);
              }}
            >
              <Icons.Eye />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record.Status !== 3 &&
        record.Status !== 4 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
            <Buttons.Ghost
              onClick={() => {
                handleEditRound(record);
              }}
            >
              <Icons.EditTwo />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        (record.Status === 1 || record.Status === 2) ? (
          <Tooltip placement="top" title={t("common:table_tooltip_cancel")}>
            <Buttons.Ghost onClick={() => handleCancelRound(record)}>
              <Icons.CloseCircle />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
        record?.TotalNumberOfRegistration <= 0 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
            <Buttons.Ghost
              onClick={() => {
                handleDeleteRound(record);
              }}
            >
              <Icons.Trash />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let roundsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:events_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_PublicOnly"),
    dataIndex: "PublicOnly",
    key: "PublicOnly",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.PublicOnly ? <Yes /> : <No />,
  },
  {
    title: t("common:events_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:events_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let roundsTemplateColumns = (
  t: any,
  locale: any,
  pathname: string,
  handleEditRound: any,
  handleDeleteRound: any
) => [
  {
    title: t("common:rounds_table_column_RoundEN"),
    dataIndex: "RoundNameE",
    key: "RoundNameE",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_RoundAR"),
    dataIndex: "RoundNameA",
    key: "RoundNameA",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_SerailNumber"),
    dataIndex: "SerailNumber",
    key: "SerailNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_CategoryName"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text || " - "}</TableGreyText>
    ),
  },
  {
    title: t("common:rounds_table_column_GenderName"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_IsSelfTrained"),
    dataIndex: "IsSelfTrained",
    key: "IsSelfTrained",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsSelfTrained ? <Yes /> : <No />,
  },
  {
    title: t("common:rounds_table_column_IsLocalCamel"),
    dataIndex: "IsLocalCamel",
    key: "IsLocalCamel",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsLocalCamel ? <Yes /> : <No />,
  },
  {
    title: t("common:rounds_table_column_IsPublicOnly"),
    dataIndex: "IsPublicOnly",
    key: "IsPublicOnly",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsPublicOnly ? <Yes /> : <No />,
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") ? (
          <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
            <Buttons.Ghost
              onClick={() => {
                handleEditRound(record);
              }}
            >
              <Icons.EditTwo />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") ? (
          <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
            <Buttons.Ghost onClick={() => handleDeleteRound(record)}>
              <Icons.Trash />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let raceRegistrationColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleUnRegistration: any,
  handleRevertRegistrationCancellation: any,
  handleCreateNewTrophyQualification: any
) => [
  {
    title: t("common:age_breed_check_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Event?.EventsNameA
          : record?.Event?.EventsNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Races"),
    dataIndex: "Races",
    key: "Races",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.Races?.RaceNameA : record?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Round"),
    dataIndex: "Round",
    key: "Round",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Round?.RoundNameA
          : record?.Round?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_participant_number"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Participants?.DisplayParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_participant"),
    dataIndex: locale === "ar" ? "ParticipantA" : "ParticipantE",
    key: "participant",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Participants?.ParticipantNameA
          : record?.Participants?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Camel?.CamelNameA
          : record?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.Camel?.MicrochipNumber}</TableGreyText>
    ),
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.GenderName || ""}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_category"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.CamelCategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.Camel?.AgeName || ""}</TableGreyText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_RaceDate"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) =>
      record?.Races?.RaceExecutiondate ? (
        <TableBlackText noWrap={false}>
          {moment(record?.Races?.RaceExecutiondate).format("DD/MM/YYYY") ||
            " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:races_table_column_TimingName"),
    dataIndex: "TimingName",
    key: "TimingName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Races?.TimingName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_IsDeleted"),
    dataIndex: "IsDeleted",
    key: "IsDeleted",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsDeleted ? <Deleted /> : <Available />,
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
        !record?.IsPublished &&
        !record?.IsDeleted ? (
          <Tooltip
            placement="top"
            title={t("common:table_tooltip_un_register")}
          >
            <Buttons.Ghost
              onClick={() => {
                handleUnRegistration(record);
              }}
            >
              <Icons.CloseFilled />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") &&
        !record?.IsPublished &&
        record?.IsDeleted ? (
          <Tooltip placement="top" title={t("common:table_tooltip_revert")}>
            <Buttons.Ghost
              onClick={() => {
                handleRevertRegistrationCancellation(record);
              }}
            >
              <Icons.Revert />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Create") &&
        !record?.IsTrophyQualified ? (
          <Tooltip
            placement="top"
            title={t("common:table_tooltip_qualification")}
          >
            <Buttons.Ghost
              onClick={() => {
                handleCreateNewTrophyQualification(record);
              }}
            >
              <Icons.Qualification />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Create") ? (
          <Tooltip placement="top" title={t("common:table_tooltip_print")}>
            <Buttons.Ghost onClick={() => {}}>
              <Icons.Print />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let raceRegistrationAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:age_breed_check_table_column_CountryOfregistrationName"),
    dataIndex: "CountryOfregistrationName",
    key: "CountryOfregistrationName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Participants?.CountryOfregistrationName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NationalityName"),
    dataIndex: "NationalityName",
    key: "NationalityName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Participants?.NationalityName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_raceCategory"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Races?.CategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_track"),
    dataIndex: locale === "ar" ? "TrackNameA" : "TrackNameE",
    key: "track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Races?.TrackNameA
          : record?.Races?.TrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer_number"),
    dataIndex: "TrainerId",
    key: "TrainerId",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Trainer?.ParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer"),
    dataIndex: locale === "ar" ? "TrainerNameA" : "TrainerNameE",
    key: "trainer",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Trainer?.DisplayParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
];

export let cancelledRaceRegistrationColumns = (t: any, locale: any) => [
  {
    title: t("common:age_breed_check_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Event?.EventsNameA
          : record?.Event?.EventsNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Races"),
    dataIndex: "Races",
    key: "Races",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.Races?.RaceNameA : record?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Round"),
    dataIndex: "Round",
    key: "Round",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Round?.RoundNameA
          : record?.Round?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_participant_number"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Participants?.DisplayParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_participant"),
    dataIndex: locale === "ar" ? "ParticipantA" : "ParticipantE",
    key: "participant",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Participants?.ParticipantNameA
          : record?.Participants?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Camel?.CamelNameA
          : record?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.Camel?.MicrochipNumber}</TableGreyText>
    ),
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.GenderName || ""}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_category"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.CamelCategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.Camel?.AgeName || ""}</TableGreyText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_RaceDate"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) =>
      record?.Races?.RaceExecutiondate ? (
        <TableBlackText noWrap={false}>
          {moment(record?.Races?.RaceExecutiondate).format("DD/MM/YYYY") ||
            " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:races_table_column_TimingName"),
    dataIndex: "TimingName",
    key: "TimingName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Races?.TimingName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:cancelled_race_registration_table_column_Published"),
    dataIndex: "IsPublished",
    key: "IsPublished",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsPublished ? <Yes /> : <No />,
  },
  {
    title: t("common:cancelled_race_registration_table_column_deletedBy"),
    dataIndex: "DeletedBy",
    key: "DeletedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:cancelled_race_registration_table_column_deletedDate"),
    dataIndex: "DeletedDate",
    key: "DeletedDate",
    render: (text: any, record: any, index: any) =>
      record?.Races?.RaceExecutiondate ? (
        <TableBlackText noWrap={false}>
          {moment(record?.DeletedDate).format("DD/MM/YYYY HH:mm") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let cancelledRaceRegistrationAdditionalColumns = (
  t: any,
  locale: any
) => [
  {
    title: t("common:age_breed_check_table_column_CountryOfregistrationName"),
    dataIndex: "CountryOfregistrationName",
    key: "CountryOfregistrationName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Participants?.CountryOfregistrationName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NationalityName"),
    dataIndex: "NationalityName",
    key: "NationalityName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Participants?.NationalityName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_raceCategory"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Races?.CategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_track"),
    dataIndex: locale === "ar" ? "TrackNameA" : "TrackNameE",
    key: "track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Races?.TrackNameA
          : record?.Races?.TrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer_number"),
    dataIndex: "TrainerId",
    key: "TrainerId",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Trainer?.ParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer"),
    dataIndex: locale === "ar" ? "TrainerNameA" : "TrainerNameE",
    key: "trainer",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Trainer?.DisplayParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
];

export let newRegistrarionRaceColumns = (t: any, locale: any) => [
  {
    title: t("common:age_breed_check_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.EventNameA : record?.EventNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Races"),
    dataIndex: "Races",
    key: "Races",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RaceNameA : record?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text}</TableGreyText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Track"),
    dataIndex: "Track",
    key: "Track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.TrackNameA : record?.TrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_category"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{text || "-"}</TableGreyText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_DisplayRaceExecutionDate"),
    dataIndex: "DisplayRaceExecutionDate",
    key: "DisplayRaceExecutionDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.DisplayRaceExecutionDate || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_TimingName"),
    dataIndex: "TimingName",
    key: "TimingName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_Distance"),
    dataIndex: "Distance",
    key: "Distance",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
];

export let newRegistrarionRoundColumns = (t: any, locale: any) => [
  {
    title: t("common:trophy_qualification_table_column_Round"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RoundNameA : record?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_category"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:rounds_table_column_IsSelfTrained"),
    dataIndex: "IsSelfTrained",
    key: "IsSelfTrained",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsSelfTrained ? <Yes /> : <No />,
  },
  {
    title: t("common:rounds_table_column_IsLocalCamel"),
    dataIndex: "IsLocalCamel",
    key: "IsLocalCamel",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsLocalCamel ? <Yes /> : <No />,
  },
  {
    title: t("common:events_table_column_TotalNumberOfRegistration"),
    dataIndex: "TotalNumberOfRegistration",
    key: "TotalNumberOfRegistration",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "0"}</TableBlackText>
    ),
  },
];

export let newRegistrarionCamelColumns = (
  t: any,
  locale: any,
  pathname: string,
  handleRaceRegistration: any,
  handleRaceUnRegistration: any
) => [
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Camel?.CamelNameA
          : record?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer"),
    dataIndex: locale === "ar" ? "TrainerNameA" : "TrainerNameE",
    key: "trainer",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Camel?.TrainerNameA || "-"
          : record?.Camel?.TrainerNameE || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.Camel?.MicrochipNumber}</TableGreyText>
    ),
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.GenderName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:races_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.Camel?.AgeName || "-"}</TableGreyText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CamelCategoryName"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.CamelCategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Create") &&
        record?.HasRegistrationAllowed ? (
          <Tooltip placement="top" title={t("common:table_tooltip_register")}>
            <Buttons.Ghost
              onClick={() => {
                handleRaceRegistration(record?.Camel);
              }}
            >
              <Icons.SuccessFilled />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {record?.IsForbidden ? (
          <Tooltip placement="top" title={record?.ForbiddenMessage}>
            <Icons.ForbiddenCircle />
          </Tooltip>
        ) : null}
        {record?.IsLocked ? (
          <Tooltip placement="top" title={record?.LockMessage}>
            <Icons.LockLinear />
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Create") &&
        record?.HasUnRegistrationAllowed ? (
          <Tooltip
            placement="top"
            title={t("common:table_tooltip_un_register")}
          >
            <Buttons.Ghost
              onClick={() => {
                handleRaceUnRegistration(record?.Camel);
              }}
            >
              <Icons.CloseFilled />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let raceResultColumns = (
  t: any,
  locale: any,
  pathname: string,
  handleDeleteRaceResult: any,
  handleUpdateResult: any
) => [
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Camel?.CamelNameA
          : record?.RegistartionDetails?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>
        {record?.RegistartionDetails?.Camel?.MicrochipNumber}
      </TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Participants?.DisplayParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Participants?.ParticipantNameA
          : record?.RegistartionDetails?.Participants?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CountryOfregistrationName"),
    dataIndex: "CountryOfregistrationName",
    key: "CountryOfregistrationName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Participants?.CountryOfregistrationName ||
          "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_DurationString"),
    dataIndex: "DurationString",
    key: "DurationString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.DurationString || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_Rank"),
    dataIndex: "Rank",
    key: "Rank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.InitialRank || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_LabTest"),
    dataIndex: "LabTest",
    key: "LabTest",
    render: (text: any, record: any, index: any) =>
      record?.TestResult == 1 ? (
        <Tooltip placement="top" title={record?.TestResultString}>
          <Icons.StatusPaused />
        </Tooltip>
      ) : record?.TestResult == 2 ? (
        <Tooltip placement="top" title={record?.TestResultString}>
          <Icons.SuccessFilled />
        </Tooltip>
      ) : record?.TestResult == 3 ? (
        <Tooltip placement="top" title={record?.TestResultString}>
          <Icons.CloseFilled />
        </Tooltip>
      ) : null,
  },
  {
    title: t("common:age_breed_check_table_column_StatusString"),
    dataIndex: "StatusString",
    key: "StatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {(record?.Status != 0 && record?.StatusString) || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:dashboard_card_renewal_requests_table_column_action"),
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => {
      if (useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit")) {
        if (
          (record?.RegistartionDetails?.Record?.RaceResultStatus == 0 ||
            record?.RegistartionDetails?.Record?.RaceResultStatus == 1) &&
          !record?.IsFinanceVerfied
        ) {
          return (
            <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
              <Buttons.Ghost
                onClick={() => {
                  handleUpdateResult(record);
                }}
              >
                <Icons.EditTwo />
              </Buttons.Ghost>
            </Tooltip>
          );
        }
      }
      if (useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete")) {
        if (
          (record?.RegistartionDetails?.Round?.RaceResultStatus == 0 ||
            record?.RegistartionDetails?.Round?.RaceResultStatus == 1) &&
          !record?.IsFinanceVerfied
        ) {
          if (!_.isNull(record?.InitialRank) && record?.TestResult == 0) {
            return (
              <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
                <Buttons.Ghost onClick={() => handleDeleteRaceResult(record)}>
                  <Icons.Trash />
                </Buttons.Ghost>
              </Tooltip>
            );
          }
        }
      }
    },
  },
];

export let raceResultAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>
        {record?.RegistartionDetails?.Camel?.AgeName || "-"}
      </TableGreyText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CamelCategoryName"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Camel?.CamelCategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Camel?.GenderName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:trophy_qualification_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Event?.EventsNameA
          : record?.RegistartionDetails?.Event?.EventsNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_DisplayRaceExecutionDate"),
    dataIndex: "DisplayRaceExecutionDate",
    key: "DisplayRaceExecutionDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Races?.DisplayRaceExecutionDate || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_FinalRank"),
    dataIndex: "FinalRank",
    key: "FinalRank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.FinalRank || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_FinanceVerfiedBy"),
    dataIndex: "FinanceVerfiedBy",
    key: "FinanceVerfiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_FinanceVerfiedDate"),
    dataIndex: "FinanceVerfiedDate",
    key: "FinanceVerfiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:trophy_qualification_table_column_Race"),
    dataIndex: "Race",
    key: "Race",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Races?.RaceNameA
          : record?.RegistartionDetails?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
];

export let labResultColumns = (
  t: any,
  locale: any,
  pathname: any,
  isRaceSelected: boolean,
  handleBloodTest: any,
  handleUrineTest: any,
  handleTestNoClick: any,
  handleDocumentAddClick: any,
  handleDocumentViewerClick: any
) => [
  {
    title: t("common:lab_result_table_column_TestNumber"),
    dataIndex: "TestNumber",
    key: "TestNumber",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost
        onClick={() => {
          handleTestNoClick(record?.Id);
        }}
        style={{ padding: 0 }}
      >
        <TableYellowText>{text}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Event?.EventsNameA
          : record?.RaceResult?.RegistartionDetails?.Event?.EventsNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Race"),
    dataIndex: "Race",
    key: "Race",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Races?.RaceNameA
          : record?.RaceResult?.RegistartionDetails?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Round"),
    dataIndex: "Round",
    key: "Round",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Round?.RoundNameA
          : record?.RaceResult?.RegistartionDetails?.Round?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Track"),
    dataIndex: "Track",
    key: "Track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Races?.TrackNameA
          : record?.RaceResult?.RegistartionDetails?.Races?.TrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_FinalRank"),
    dataIndex: "FinalRank",
    key: "FinalRank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.FinalRank || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Camel?.CamelNameA
          : record?.RaceResult?.RegistartionDetails?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>
        {record?.RaceResult?.RegistartionDetails?.Camel?.MicrochipNumber}
      </TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {
          record?.RaceResult?.RegistartionDetails?.Participants
            ?.DisplayParticipantNumber
        }
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Participants
              ?.ParticipantNameA
          : record?.RaceResult?.RegistartionDetails?.Participants
              ?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_result_table_column_TrainerNumber"),
    dataIndex: "TrainerNumber",
    key: "TrainerNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Trainer
          ?.DisplayParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_result_table_column_TrainerName"),
    dataIndex: locale === "ar" ? "TrainerNameA" : "TrainerNameE",
    key: "TrainerName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Trainer
              ?.ParticipantNameA || "-"
          : record?.RaceResult?.RegistartionDetails?.Trainer
              ?.ParticipantNameE || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_result_table_column_SampleSerialNumber"),
    dataIndex: "SampleSerialNumber",
    key: "SampleSerialNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Docs"),
    dataIndex: "Documents",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        isRaceSelected ? (
          <Tooltip placement="top" title={t("common:table_tooltip_add_new")}>
            <Buttons.Ghost onClick={() => handleDocumentAddClick(record)}>
              <Icons.AddGrid />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        isRaceSelected ? (
          <Tooltip placement="top" title={t("common:table_tooltip_explore")}>
            <Buttons.Ghost onClick={() => handleDocumentViewerClick(record)}>
              <Icons.ImportDark />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
  {
    title: t("common:lab_result_table_column_BloodTest"),
    dataIndex: "BloodTest",
    key: "BloodTest",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.BloodTestResult == 1 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_pending")}>
          <Buttons.Ghost onClick={() => handleBloodTest(record)}>
            <Icons.StatusPaused />
          </Buttons.Ghost>
        </Tooltip>
      ) : record?.BloodTestResult == 2 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_passed")}>
          <Buttons.Ghost onClick={() => handleBloodTest(record)}>
            <Icons.SuccessFilled />
          </Buttons.Ghost>
        </Tooltip>
      ) : record?.BloodTestResult == 3 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_failed")}>
          <Buttons.Ghost onClick={() => handleBloodTest(record)}>
            <Icons.CloseFilled />
          </Buttons.Ghost>
        </Tooltip>
      ) : null,
  },
  {
    title: t("common:lab_result_table_column_UrineTest"),
    dataIndex: "UrineTest",
    key: "UrineTest",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.UrineTestResult == 1 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_pending")}>
          <Buttons.Ghost onClick={() => handleUrineTest(record)}>
            <Icons.StatusPaused />
          </Buttons.Ghost>
        </Tooltip>
      ) : record?.UrineTestResult == 2 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_passed")}>
          <Buttons.Ghost onClick={() => handleUrineTest(record)}>
            <Icons.SuccessFilled />
          </Buttons.Ghost>
        </Tooltip>
      ) : record?.UrineTestResult == 3 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_failed")}>
          <Buttons.Ghost onClick={() => handleUrineTest(record)}>
            <Icons.CloseFilled />
          </Buttons.Ghost>
        </Tooltip>
      ) : null,
  },
  {
    title: t("common:lab_result_table_column_Result"),
    dataIndex: "Result",
    key: "Result",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Tooltip placement="top" title={record?.RaceResult?.TestResultString}>
        {record?.FinalResult == 1 ? (
          <Icons.StatusPaused />
        ) : record?.FinalResult == 2 ? (
          <Icons.SuccessFilled />
        ) : record?.FinalResult == 3 ? (
          <Icons.CloseFilled />
        ) : null}
      </Tooltip>
    ),
  },
  {
    title: "",
    dataIndex: "PDF File Download",
    key: "PDF File Download",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Tooltip placement="top" title={t("common:table_tooltip_print")}>
        <Icons.FilePDF />
      </Tooltip>
    ),
  },
];

export let labResultAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>
        {record?.RaceResult?.RegistartionDetails?.Camel?.AgeName || "-"}
      </TableGreyText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_BloodSampleCollected"),
    dataIndex: "BloodSampleCollected",
    key: "BloodSampleCollected",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.BloodSampleCollected ? <Yes /> : <No />,
  },
  {
    title: t("common:lab_test_results_table_column_BloodSubstance"),
    dataIndex: "BloodSubstance",
    key: "BloodSubstance",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_BloodTestComment"),
    dataIndex: "BloodTestComment",
    key: "BloodTestComment",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_BloodTestedBy"),
    dataIndex: "BloodTestedBy",
    key: "BloodTestedBy",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_BloodTestedTime"),
    dataIndex: "BloodTestedTime",
    key: "BloodTestedTime",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:lab_test_results_table_column_SmapleCollectedBy"),
    dataIndex: "SmapleCollectedBy",
    key: "SmapleCollectedBy",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_SampleCollcetdTime"),
    dataIndex: "SampleCollcetdTime",
    key: "SampleCollcetdTime",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:lab_test_results_table_column_CamelCategoryName"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Camel?.CamelCategoryName ||
          "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_RaceCategoryName"),
    dataIndex: "RaceCategoryName",
    key: "RaceCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Races?.CategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NationalityName"),
    dataIndex: "NationalityName",
    key: "NationalityName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Participants
          ?.NationalityName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_DcrcNumber"),
    dataIndex: "DcrcNumber",
    key: "DcrcNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_SerialNumber"),
    dataIndex: "SerialNumber",
    key: "SerialNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_UrineSampleCollected"),
    dataIndex: "UrineSampleCollected",
    key: "UrineSampleCollected",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.UrineSampleCollected ? <Yes /> : <No />,
  },
  {
    title: t("common:lab_test_results_table_column_UrineSubstance"),
    dataIndex: "UrineSubstance",
    key: "UrineSubstance",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_UrineTestComment"),
    dataIndex: "UrineTestComment",
    key: "UrineTestComment",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_UrineTestedBy"),
    dataIndex: "UrineTestedBy",
    key: "UrineTestedBy",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_UrineTestedTime"),
    dataIndex: "UrineTestedTime",
    key: "UrineTestedTime",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let preTestResultColumns = (
  t: any,
  locale: any,
  handleBloodTest: any,
  handleUrineTest: any,
  handleTestNoClick: any,
  handleDocumentAddClick: any,
  handleDocumentViewerClick: any
) => [
  {
    title: t("common:lab_result_table_column_TestNumber"),
    dataIndex: "TestNumber",
    key: "TestNumber",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost
        onClick={() => {
          handleTestNoClick(record.Id);
        }}
        style={{ padding: 0 }}
      >
        <TableYellowText>{text}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Event?.EventsNameA
          : record?.RegistartionDetails?.Event?.EventsNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Race"),
    dataIndex: "Race",
    key: "Race",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Races?.RaceNameA
          : record?.RegistartionDetails?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Round"),
    dataIndex: "Round",
    key: "Round",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Round?.RoundNameA
          : record?.RegistartionDetails?.Round?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Track"),
    dataIndex: "Track",
    key: "Track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Races?.TrackNameA
          : record?.RegistartionDetails?.Races?.TrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_FinalRank"),
    dataIndex: "FinalRank",
    key: "FinalRank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.FinalRank || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Camel?.CamelNameA
          : record?.RegistartionDetails?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>
        {record?.RegistartionDetails?.Camel?.MicrochipNumber}
      </TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Participants?.DisplayParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Participants?.ParticipantNameA
          : record?.RegistartionDetails?.Participants?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_result_table_column_TrainerNumber"),
    dataIndex: "TrainerNumber",
    key: "TrainerNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Trainer?.DisplayParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_result_table_column_TrainerName"),
    dataIndex: locale === "ar" ? "TrainerNameA" : "TrainerNameE",
    key: "TrainerName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Trainer?.ParticipantNameA || "-"
          : record?.RegistartionDetails?.Trainer?.ParticipantNameE || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_result_table_column_SampleSerialNumber"),
    dataIndex: "SampleSerialNumber",
    key: "SampleSerialNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Docs"),
    dataIndex: "Documents",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        <Tooltip placement="top" title={t("common:table_tooltip_add_new")}>
          <Buttons.Ghost onClick={() => handleDocumentAddClick(record)}>
            <Icons.AddGrid />
          </Buttons.Ghost>
        </Tooltip>
        <Tooltip placement="top" title={t("common:table_tooltip_explore")}>
          <Buttons.Ghost onClick={() => handleDocumentViewerClick(record)}>
            <Icons.ImportDark />
          </Buttons.Ghost>
        </Tooltip>
      </Space>
    ),
  },
  {
    title: t("common:lab_result_table_column_BloodTest"),
    dataIndex: "BloodTest",
    key: "BloodTest",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.BloodTestResult == 1 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_pending")}>
          <Buttons.Ghost onClick={() => handleBloodTest(record)}>
            <Icons.StatusPaused />
          </Buttons.Ghost>
        </Tooltip>
      ) : record?.BloodTestResult == 2 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_passed")}>
          <Buttons.Ghost onClick={() => handleBloodTest(record)}>
            <Icons.SuccessFilled />
          </Buttons.Ghost>
        </Tooltip>
      ) : record?.BloodTestResult == 3 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_failed")}>
          <Buttons.Ghost onClick={() => handleBloodTest(record)}>
            <Icons.CloseFilled />
          </Buttons.Ghost>
        </Tooltip>
      ) : null,
  },
  {
    title: t("common:lab_result_table_column_UrineTest"),
    dataIndex: "UrineTest",
    key: "UrineTest",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.UrineTestResult == 1 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_pending")}>
          <Buttons.Ghost onClick={() => handleUrineTest(record)}>
            <Icons.StatusPaused />
          </Buttons.Ghost>
        </Tooltip>
      ) : record?.UrineTestResult == 2 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_passed")}>
          <Buttons.Ghost onClick={() => handleUrineTest(record)}>
            <Icons.SuccessFilled />
          </Buttons.Ghost>
        </Tooltip>
      ) : record?.UrineTestResult == 3 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_failed")}>
          <Buttons.Ghost onClick={() => handleUrineTest(record)}>
            <Icons.CloseFilled />
          </Buttons.Ghost>
        </Tooltip>
      ) : null,
  },
  {
    title: t("common:lab_result_table_column_Result"),
    dataIndex: "Result",
    key: "Result",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Tooltip placement="top" title={record?.RaceResult?.TestResultString}>
        {record?.FinalResult == 1 ? (
          <Icons.StatusPaused />
        ) : record?.FinalResult == 2 ? (
          <Icons.SuccessFilled />
        ) : record?.FinalResult == 3 ? (
          <Icons.CloseFilled />
        ) : null}
      </Tooltip>
    ),
  },
  {
    title: "",
    dataIndex: "PDF File Download",
    key: "PDF File Download",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Tooltip placement="top" title={t("common:table_tooltip_print")}>
        <Icons.FilePDF />
      </Tooltip>
    ),
  },
];

export let preTestResultAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_age"),
    dataIndex: "AgeName",
    key: "AgeName",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>
        {record?.RaceResult?.RegistartionDetails?.Camel?.AgeName || "-"}
      </TableGreyText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_BloodSampleCollected"),
    dataIndex: "BloodSampleCollected",
    key: "BloodSampleCollected",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.BloodSampleCollected ? <Yes /> : <No />,
  },
  {
    title: t("common:lab_test_results_table_column_BloodSubstance"),
    dataIndex: "BloodSubstance",
    key: "BloodSubstance",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_BloodTestComment"),
    dataIndex: "BloodTestComment",
    key: "BloodTestComment",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_BloodTestedBy"),
    dataIndex: "BloodTestedBy",
    key: "BloodTestedBy",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_BloodTestedTime"),
    dataIndex: "BloodTestedTime",
    key: "BloodTestedTime",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:lab_test_results_table_column_SmapleCollectedBy"),
    dataIndex: "SmapleCollectedBy",
    key: "SmapleCollectedBy",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_SampleCollcetdTime"),
    dataIndex: "SampleCollcetdTime",
    key: "SampleCollcetdTime",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:lab_test_results_table_column_CamelCategoryName"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Camel?.CamelCategoryName ||
          "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_RaceCategoryName"),
    dataIndex: "RaceCategoryName",
    key: "RaceCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Races?.CategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NationalityName"),
    dataIndex: "NationalityName",
    key: "NationalityName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Participants
          ?.NationalityName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_DcrcNumber"),
    dataIndex: "DcrcNumber",
    key: "DcrcNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_SerialNumber"),
    dataIndex: "SerialNumber",
    key: "SerialNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_UrineSampleCollected"),
    dataIndex: "UrineSampleCollected",
    key: "UrineSampleCollected",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.UrineSampleCollected ? <Yes /> : <No />,
  },
  {
    title: t("common:lab_test_results_table_column_UrineSubstance"),
    dataIndex: "UrineSubstance",
    key: "UrineSubstance",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_UrineTestComment"),
    dataIndex: "UrineTestComment",
    key: "UrineTestComment",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_UrineTestedBy"),
    dataIndex: "UrineTestedBy",
    key: "UrineTestedBy",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:lab_test_results_table_column_UrineTestedTime"),
    dataIndex: "UrineTestedTime",
    key: "UrineTestedTime",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let resultSummaryColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleResultVerify: any,
  loading: boolean
) => [
  {
    title: t("common:trophy_qualification_table_column_Round"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RoundNameA : record?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:result_summary_table_column_NoOfParticipants"),
    dataIndex: "NoOfParticipants",
    key: "NoOfParticipants",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || 0}</TableBlackText>
    ),
  },
  {
    title: t("common:result_summary_table_column_PrizeCount"),
    dataIndex: "PrizeCount",
    key: "PrizeCount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || 0}</TableBlackText>
    ),
  },
  {
    title: t("common:result_summary_table_column_TotalRanks"),
    dataIndex: "TotalRanks",
    key: "TotalRanks",
    render: (text: any, record: any, index: any) => {
      let bgColorClass = "";
      if (text === record?.PrizeCount) {
        if (record?.PrizeCount <= 0) {
          bgColorClass = "yellow-table-cell";
        }
      }
      if (text === record?.TotalRanks) {
        if (record?.PrizeCount > 0) {
          if (record?.HasDuplicate) {
            bgColorClass = "yellow-table-cell";
          } else if (record?.NoOfParticipants >= record?.PrizeCount) {
            if (record?.TotalRanks != record?.PrizeCount) {
              bgColorClass = "red-table-cell";
            }
          } else if (record?.NoOfParticipants < record?.PrizeCount) {
            if (record?.TotalRanks < record?.PrizeCount) {
              bgColorClass = "red-table-cell";
            }
          }
        }
      }
      if (text === record?.PendingLabTest) {
        if (record?.PendingLabTest > 0) {
          bgColorClass = "red-table-cell";
        }
      }
      return (
        <TableYellowText className={bgColorClass}>{text || 0}</TableYellowText>
      );
    },
  },
  {
    title: t("common:result_summary_table_column_LabTestCount"),
    dataIndex: "LabTestCount",
    key: "LabTestCount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || 0}</TableBlackText>
    ),
  },
  {
    title: t("common:result_summary_table_column_SuccessTest"),
    dataIndex: "SuccessTest",
    key: "SuccessTest",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || 0}</TableBlackText>
    ),
  },
  {
    title: t("common:result_summary_table_column_FailedTest"),
    dataIndex: "FailedTest",
    key: "FailedTest",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || 0}</TableBlackText>
    ),
  },
  {
    title: t("common:result_summary_table_column_PendingLabTest"),
    dataIndex: "PendingLabTest",
    key: "PendingLabTest",
    render: (text: any, record: any, index: any) => {
      let bgColorClass = "";
      if (text === record?.PrizeCount) {
        if (record?.PrizeCount <= 0) {
          bgColorClass = "yellow-table-cell";
        }
      }
      if (text === record?.TotalRanks) {
        if (record?.PrizeCount > 0) {
          if (record?.HasDuplicate) {
            bgColorClass = "yellow-table-cell";
          } else if (record?.NoOfParticipants >= record?.PrizeCount) {
            if (record?.TotalRanks != record?.PrizeCount) {
              bgColorClass = "red-table-cell";
            }
          } else if (record?.NoOfParticipants < record?.PrizeCount) {
            if (record?.TotalRanks < record?.PrizeCount) {
              bgColorClass = "red-table-cell";
            }
          }
        }
      }
      if (text === record?.PendingLabTest) {
        if (record?.PendingLabTest > 0) {
          bgColorClass = "red-table-cell";
        }
      }
      return (
        <TableBlackText noWrap={false} className={bgColorClass}>
          {text || 0}
        </TableBlackText>
      );
    },
  },
  {
    title: t("common:result_summary_table_column_Cancelled"),
    dataIndex: "Cancelled",
    key: "Cancelled",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || 0}</TableBlackText>
    ),
  },
  {
    title: t("common:result_summary_table_column_RaceResultStatus"),
    dataIndex: "StatusString",
    key: "StatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:result_summary_table_column_IsFinanceVerfied"),
    dataIndex: "FinanceVerificationString",
    key: "FinanceVerificationString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "Documents",
    key: "Action",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
      record?.RaceResultStatus == 1 &&
      record?.PrizeCount > 0 ? (
        <Tooltip placement="top" title={t("common:table_tooltip_verify")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:result_summary_verify_confirm_text")}
            onConfirm={() => handleResultVerify(record?.RoundId)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={loading}
          >
            <Buttons.Ghost>
              <Icons.CircleTick />
            </Buttons.Ghost>
          </Popconfirm>
        </Tooltip>
      ) : null,
  },
];

export let resultSummaryAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:lab_test_results_table_column_HasDuplicate"),
    dataIndex: "HasDuplicate",
    key: "HasDuplicate",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.HasDuplicate ? <Yes /> : <No />,
  },
  {
    title: t("common:result_summary_table_column_RaceExecutiondate"),
    dataIndex: "RaceExecutiondate",
    key: "RaceExecutiondate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : null,
  },
];

export let prizeSearchColumns = (t: any, locale: any) => [
  {
    title: t("common:trophy_qualification_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Event?.EventsNameA
          : record?.RaceResult?.RegistartionDetails?.Event?.EventsNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Race"),
    dataIndex: "Race",
    key: "Race",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Races?.RaceNameA
          : record?.RaceResult?.RegistartionDetails?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Track"),
    dataIndex: "Track",
    key: "Track",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Races?.TrackNameA
          : record?.RaceResult?.RegistartionDetails?.Races?.TrackNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_DisplayRaceExecutionDate"),
    dataIndex: "DisplayRaceExecutionDate",
    key: "DisplayRaceExecutionDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Races
          ?.DisplayRaceExecutionDate || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_SerailNumber"),
    dataIndex: "SerailNumber",
    key: "SerailNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Round?.SerailNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_Rank"),
    dataIndex: "Rank",
    key: "Rank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.InitialRank || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Camel?.CamelNameA
          : record?.RaceResult?.RegistartionDetails?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantNumber"),
    dataIndex: "ParticipantNumber",
    key: "ParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {
          record?.RaceResult?.RegistartionDetails?.Participants
            ?.ParticipantNumber
        }
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Participants
              ?.ParticipantNameA
          : record?.RaceResult?.RegistartionDetails?.Participants
              ?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_COR"),
    dataIndex: "CountryOfRegistration",
    key: "CountryOfRegistration",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {
          record?.RaceResult?.RegistartionDetails?.Participants
            ?.DisplayCountryOfRegistration
        }
      </TableBlackText>
    ),
  },
  {
    title: t("common:lab_result_table_column_TrainerName"),
    dataIndex: locale === "ar" ? "TrainerNameA" : "TrainerNameE",
    key: "TrainerName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Trainer
              ?.ParticipantNameA || "-"
          : record?.RaceResult?.RegistartionDetails?.Trainer
              ?.ParticipantNameE || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_trainer_number"),
    dataIndex: "TrainerId",
    key: "TrainerId",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Trainer?.ParticipantNumber ||
          "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_Cash"),
    dataIndex: "CashAmount",
    key: "CashAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.PrizeDetail?.CashAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_SettlementAmount"),
    dataIndex: "SettlementAmount",
    key: "SettlementAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.SettlementAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_ClaimSettlmentAmount"),
    dataIndex: "ClaimSettlmentAmount",
    key: "ClaimSettlmentAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.ClaimSettlmentAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_PayableAmount"),
    dataIndex: "PayableAmount",
    key: "PayableAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.PayableAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_PaidAmount"),
    dataIndex: "PaidAmount",
    key: "PaidAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.PaidAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_ClaimCreditAmount"),
    dataIndex: "ClaimCreditAmount",
    key: "ClaimCreditAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.ClaimCreditAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_ClaimCreditPaid"),
    dataIndex: "ClaimCreditPaid",
    key: "ClaimCreditPaid",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ClaimPaidAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_ClaimDebit/Adjustment"),
    dataIndex: "ClaimDebit/Adjustment",
    key: "ClaimDebit/Adjustment",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ClaimDebitAdjustAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_CashStatusString"),
    dataIndex: "CashStatusString",
    key: "CashStatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.CashStatusString || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_FineReason"),
    dataIndex: "FineReason",
    key: "FineReason",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.FineReason || "-"}
      </TableBlackText>
    ),
  },
];

export let prizeSearchAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:prize_search_table_column_BankTransferRef"),
    dataIndex: "BankTransferRef",
    key: "BankTransferRef",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.BankTransferRef || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_BikePrize"),
    dataIndex: "BikePrize",
    key: "BikePrize",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.PrizeDetail?.BikePrize || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_CarPrize"),
    dataIndex: "CarPrize",
    key: "CarPrize",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.PrizeDetail?.CarPrize || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_OtherPrize"),
    dataIndex: "OtherPrize",
    key: "OtherPrize",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.PrizeDetail?.OtherPrize || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_ChequeRef"),
    dataIndex: "ChequeRef",
    key: "ChequeRef",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.ChequeRef || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_DeliveredBy"),
    dataIndex: "DeliveredBy",
    key: "DeliveredBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.DeliveredBy || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_RecievedBy"),
    dataIndex: "RecievedBy",
    key: "RecievedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.RecievedBy || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_DeliveryDate"),
    dataIndex: "DeliveryDate",
    key: "DeliveryDate",
    render: (text: any, record: any, index: any) =>
      record?.RaceResult?.PrizeSheet?.DeliveryDate ? (
        <TableBlackText noWrap={false}>
          {moment(record?.RaceResult?.PrizeSheet?.DeliveryDate).format(
            "DD/MM/YYYY"
          )}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:prize_search_table_column_DeliveryNoteNumber"),
    dataIndex: "DeliveryNoteNumber",
    key: "DeliveryNoteNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.DeliveryNoteNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_InvoiceNumber"),
    dataIndex: "InvoiceNumber",
    key: "InvoiceNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.PrizeSheet?.InvoiceNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_NonCashStatusString"),
    dataIndex: "NonCashStatusString",
    key: "NonCashStatusString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.NonCashStatusString || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_PaymentDate"),
    dataIndex: "PaymentDate",
    key: "PaymentDate",
    render: (text: any, record: any, index: any) =>
      record?.RaceResult?.PrizeSheet?.PaymentDate ? (
        <TableBlackText noWrap={false}>
          {moment(record?.RaceResult?.PrizeSheet?.PaymentDate).format(
            "DD/MM/YYYY"
          )}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let newsColumns = (
  t: any,
  locale: any,
  handleEditNews: any,
  handleActiveInactiveNews: any
) => [
  {
    title: t("common:news_table_column_NewsTitle"),
    dataIndex: "NewsTitle",
    key: "NewsTitle",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:news_table_column_NewsDescription"),
    dataIndex: "NewsDescription",
    key: "NewsDescription",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:news_table_column_ImagePath"),
    dataIndex: "ImagePath",
    key: "ImagePath",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:news_table_column_Race"),
    dataIndex: "Race",
    key: "Race",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RaceNameA || "-" : record?.RaceNameE || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:news_table_column_IsActive"),
    dataIndex: "IsActive",
    key: "IsActive",
    render: (text: any, record: any, index: any) =>
      record?.IsActive ? (
        <Tooltip placement="top" title={t("common:table_tooltip_active")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:news_management_inactive_confirm_text")}
            onConfirm={() => {
              handleActiveInactiveNews(record);
            }}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.SuccessFilled />
          </Popconfirm>
        </Tooltip>
      ) : (
        <Tooltip placement="top" title={t("common:table_tooltip_inactive")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:news_management_active_confirm_text")}
            onConfirm={() => {
              handleActiveInactiveNews(record);
            }}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.CloseFilled />
          </Popconfirm>
        </Tooltip>
      ),
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
        <Buttons.Ghost
          onClick={() => {
            handleEditNews(record);
          }}
        >
          <Icons.EditTwo />
        </Buttons.Ghost>
      </Tooltip>
    ),
  },
];

export let newsAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let videoColumns = (
  t: any,
  locale: any,
  handleEditVideo: any,
  handleActiveInactiveVideo: any
) => [
  {
    title: t("common:age_breed_check_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.EventNameA : record?.EventNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Race"),
    dataIndex: "Race",
    key: "Race",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RaceNameA : record?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Round"),
    dataIndex: "RaceDate",
    key: "RaceDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RoundNameA : record?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:video_table_column_VideoURL"),
    dataIndex: "VideoURL",
    key: "VideoURL",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:video_table_column_VideoDecsription"),
    dataIndex: "VideoDecsription",
    key: "VideoDecsription",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:video_table_column_Winner"),
    dataIndex: "Winner",
    key: "Winner",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:video_table_column_Winningcamel"),
    dataIndex: "Winningcamel",
    key: "Winningcamel",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:video_table_column_Duration"),
    dataIndex: "Duration",
    key: "Duration",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:news_table_column_IsActive"),
    dataIndex: "IsActive",
    key: "IsActive",
    render: (text: any, record: any, index: any) =>
      record?.IsActive ? (
        <Tooltip placement="top" title={t("common:table_tooltip_active")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:video_inactive_confirm_text")}
            onConfirm={() => {
              handleActiveInactiveVideo(record);
            }}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.SuccessFilled />
          </Popconfirm>
        </Tooltip>
      ) : (
        <Tooltip placement="top" title={t("common:table_tooltip_inactive")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:video_active_confirm_text")}
            onConfirm={() => {
              handleActiveInactiveVideo(record);
            }}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.CloseFilled />
          </Popconfirm>
        </Tooltip>
      ),
  },
  {
    title: "",
    dataIndex: "DeleteQualification",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
        <Buttons.Ghost
          onClick={() => {
            handleEditVideo(record);
          }}
        >
          <Icons.EditTwo />
        </Buttons.Ghost>
      </Tooltip>
    ),
  },
];

export let videoAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let reRankColumns = (
  t: any,
  locale: any,
  pathname: any,
  handelReRank: any,
  handelReRankRevert: any
) => [
  {
    title: t("common:age_breed_check_table_column_Races"),
    dataIndex: "Races",
    key: "Races",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Races?.RaceNameA
          : record?.RegistartionDetails?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:prize_search_table_column_SerailNumber"),
    dataIndex: "SerailNumber",
    key: "SerailNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Round?.SerailNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Camel?.CamelNameA
          : record?.RegistartionDetails?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>
        {record?.RegistartionDetails?.Camel?.MicrochipNumber}
      </TableGreyText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CamelCategoryName"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Camel?.CamelCategoryName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_gender"),
    dataIndex: "GenderName",
    key: "GenderName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Camel?.GenderName || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RegistartionDetails?.Participants?.ParticipantNameA
          : record?.RegistartionDetails?.Participants?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_ParticipantNumber"),
    dataIndex: "ParticipantNumber",
    key: "ParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Participants?.ParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CountryOfregistrationName"),
    dataIndex: "CountryOfregistrationName",
    key: "CountryOfregistrationName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.Participants?.CountryOfregistrationName ||
          "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_NeckNumber"),
    dataIndex: "NeckNumber",
    key: "NeckNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RegistartionDetails?.NeckNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:re_rank_table_column_AgeCheckPending"),
    dataIndex: "AgeCheckPending",
    key: "AgeCheckPending",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.RegistartionDetails?.Camel?.AgeCheckPending ? <Yes /> : <No />,
  },
  {
    title: t("common:re_rank_table_column_BreedCheckPending"),
    dataIndex: "BreedCheckPending",
    key: "BreedCheckPending",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.RegistartionDetails?.Camel?.BreedCheckPending ? <Yes /> : <No />,
  },
  {
    title: t("common:re_rank_table_column_InitialRank"),
    dataIndex: "Rank",
    key: "Rank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.InitialRank || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:re_rank_table_column_NewRank"),
    dataIndex: "NewRank",
    key: "NewRank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{record?.NewRank || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:re_rank_table_column_FinalRank"),
    dataIndex: "FinalRank",
    key: "FinalRank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.FinalRank || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_LabTest"),
    dataIndex: "LabTest",
    key: "LabTest",
    render: (text: any, record: any, index: any) =>
      record?.TestResult == 1 ? (
        <Icons.StatusPaused />
      ) : record?.TestResult == 2 ? (
        <Icons.SuccessFilled />
      ) : record?.TestResult == 3 ? (
        <Icons.CloseFilled />
      ) : null,
  },
  {
    title: "",
    dataIndex: "Action",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.RegistartionDetails?.Round?.RaceResultStatus === 1 &&
        record?.FinalRank ? (
          <Tooltip placement="top" title={t("common:table_tooltip_re_rank")}>
            <Buttons.Ghost
              onClick={() => {
                handelReRank(record);
              }}
            >
              <Icons.ReRank />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.RegistartionDetails?.Round?.RaceResultStatus === 1 &&
        _.isNull(record?.FinalRank) ? (
          <Tooltip placement="top" title={t("common:table_tooltip_revert")}>
            <Buttons.Ghost onClick={() => handelReRankRevert(record)}>
              <Icons.Revert />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let reRankAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let fineListColumns = (
  t: any,
  locale: any,
  handleRefNoClick: any,
  handleDocumentViewerClick: any
) => [
  {
    title: t("common:fine_list_table_column_FineReferenceNumber"),
    dataIndex: "FineReferenceNumber",
    key: "FineReferenceNumber",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost onClick={() => handleRefNoClick(record?.Id)}>
        <TableYellowText>{text}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:fine_list_table_column_FineTypeName"),
    dataIndex: "FineTypeName",
    key: "FineTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_TeamName"),
    dataIndex: "TeamName",
    key: "TeamName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_CategoryName"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_ReasonName"),
    dataIndex: "ReasonName",
    key: "ReasonName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:trophy_qualification_table_column_Docs"),
    dataIndex: "Documents",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        <Tooltip placement="top" title={t("common:table_tooltip_explore")}>
          <Buttons.Ghost onClick={() => handleDocumentViewerClick(record?.Id)}>
            <Icons.ImportDark />
          </Buttons.Ghost>
        </Tooltip>
      </Space>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.EventNameA : record?.EventNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Races"),
    dataIndex: "Races",
    key: "Races",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RaceNameA : record?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_DisplayRaceExecutionDate"),
    dataIndex: "DisplayRaceExecutionDate",
    key: "DisplayRaceExecutionDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.DisplayRaceExecutionDate || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Round"),
    dataIndex: "RoundSerialNumber",
    key: "RoundSerialNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ParticipantDetails?.DisplayParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_CountryOfregistrationName"),
    dataIndex: "CountryOfregistrationName",
    key: "CountryOfregistrationName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ParticipantDetails?.CountryOfregistrationName}
      </TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "ParticipantName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.ParticipantDetails?.ParticipantNameA
          : record?.ParticipantDetails?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.CamelDetails?.CamelNameA
          : record?.CamelDetails?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNo",
    key: "MicrochipNo",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.CamelDetails?.MicroChipNo}</TableGreyText>
    ),
  },
  {
    title: t("common:fine_list_table_column_CommentToolTip"),
    dataIndex: "CommentToolTip",
    key: "CommentToolTip",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_FineAmount"),
    dataIndex: "FineAmount",
    key: "FineAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_PaidAmount"),
    dataIndex: "PaidAmount",
    key: "PaidAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_camel_banned"),
    dataIndex: "IsCamelBanned",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IscamelBanned ? <Yes /> : <No />,
  },
  {
    title: t("common:search_camels_table_column_owner_banned"),
    dataIndex: "IsOwnerBanned",
    key: "owner_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsOwnerBanned ? <Yes /> : <No />,
  },
  {
    title: t("common:age_breed_check_table_column_HoldResult"),
    dataIndex: "HoldResult",
    key: "HoldResult",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.HoldResult ? <Yes /> : <No />,
  },
];

export let fineListAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let fineDetailPaymentDetailsColumns = (
  t: any,
  locale: any,
  pathname: string,
  handlePaymentDelete: any
) => [
  {
    title: t("common:fine_detail_payment_detail_table_column_PayCategoryName"),
    dataIndex: "PayCategoryName",
    key: "PayCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_PayTypeName"),
    dataIndex: "PayTypeName",
    key: "PayTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_PaymentReference"),
    dataIndex: "PaymentReference",
    key: "PaymentReference",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_PaidAmount"),
    dataIndex: "PaidAmount",
    key: "PaidAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_PaidDate"),
    dataIndex: "PaidDate",
    key: "PaidDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_PaidBy"),
    dataIndex: "PaidBy",
    key: "PaidBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_MobileNumber"),
    dataIndex: "MobileNumber",
    key: "MobileNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_Remarks"),
    dataIndex: "Remarks",
    key: "Remarks",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_TransactionRef"),
    dataIndex: "TransactionRef",
    key: "TransactionRef",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_CreatedBy"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_CreatedDate"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:banned_camels_table_column_camel_deleted"),
    dataIndex: "IsDeleted",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsDeleted ? <Deleted /> : <Available />,
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_DeletedBy"),
    dataIndex: "DeletedBy",
    key: "DeletedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_DeletedDate"),
    dataIndex: "DeletedDate",
    key: "DeletedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        {useCreateEditDeleteAccess(
          _.join(_.slice(_.split(pathname, "/"), 1, 3), "/"),
          "Delete"
        ) && !record?.IsDeleted ? (
          <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
            <Buttons.Ghost onClick={() => handlePaymentDelete(record)}>
              <Icons.Trash />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
        <Tooltip placement="top" title={t("common:table_tooltip_reciept")}>
          <Icons.Reciept />
        </Tooltip>
      </Space>
    ),
  },
];

export let fineDetailAppointmentColumns = (
  t: any,
  locale: any,
  pathname: string,
  handleAppointmentDelete: any
) => [
  {
    title: t("common:fine_detail_appointments_table_column_ContcatPerson"),
    dataIndex: "ContcatPerson",
    key: "ContcatPerson",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_appointments_table_column_ContactNumber"),
    dataIndex: "ContactNumber",
    key: "ContactNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_appointments_table_column_AppointmentDate"),
    dataIndex: "AppointmentDate",
    key: "AppointmentDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_Remarks"),
    dataIndex: "Remarks",
    key: "Remarks",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_CreatedBy"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_CreatedDate"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:banned_camels_table_column_camel_deleted"),
    dataIndex: "IsDeleted",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsDeleted ? <Deleted /> : <Available />,
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_DeletedBy"),
    dataIndex: "DeletedBy",
    key: "DeletedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_detail_payment_detail_table_column_DeletedDate"),
    dataIndex: "DeletedDate",
    key: "DeletedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) =>
      useCreateEditDeleteAccess(
        _.join(_.slice(_.split(pathname, "/"), 1, 3), "/"),
        "Delete"
      ) && !record?.IsDeleted ? (
        <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
          <Buttons.Ghost onClick={() => handleAppointmentDelete(record)}>
            <Icons.Trash />
          </Buttons.Ghost>
        </Tooltip>
      ) : null,
  },
];

export let camelFineListColumns = (
  t: any,
  locale: any,
  handleRefNoClick: any
) => [
  {
    title: t("common:fine_list_table_column_FineReferenceNumber"),
    dataIndex: "FineReferenceNumber",
    key: "FineReferenceNumber",
    render: (text: any, record: any, index: any) => (
      <Buttons.Ghost onClick={() => handleRefNoClick(record?.Id)}>
        <TableYellowText>{text}</TableYellowText>
      </Buttons.Ghost>
    ),
  },
  {
    title: t("common:fine_list_table_column_FineTypeName"),
    dataIndex: "FineTypeName",
    key: "FineTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_TeamName"),
    dataIndex: "TeamName",
    key: "TeamName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_CategoryName"),
    dataIndex: "CategoryName",
    key: "CategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_ReasonName"),
    dataIndex: "ReasonName",
    key: "ReasonName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.EventNameA : record?.EventNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Races"),
    dataIndex: "Races",
    key: "Races",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar" ? record?.RaceNameA : record?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_DisplayRaceExecutionDate"),
    dataIndex: "DisplayRaceExecutionDate",
    key: "DisplayRaceExecutionDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.DisplayRaceExecutionDate || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Round"),
    dataIndex: "RoundSerialNumber",
    key: "RoundSerialNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ParticipantDetails?.DisplayParticipantNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_CountryOfregistrationName"),
    dataIndex: "CountryOfregistrationName",
    key: "CountryOfregistrationName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ParticipantDetails?.CountryOfregistrationName}
      </TableBlackText>
    ),
  },
  {
    title: t("common:participant_table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "ParticipantName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.ParticipantDetails?.ParticipantNameA
          : record?.ParticipantDetails?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.CamelDetails?.CamelNameA
          : record?.CamelDetails?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNo",
    key: "MicrochipNo",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>{record?.CamelDetails?.MicroChipNo}</TableGreyText>
    ),
  },
  {
    title: t("common:fine_list_table_column_CommentToolTip"),
    dataIndex: "CommentToolTip",
    key: "CommentToolTip",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_FineAmount"),
    dataIndex: "FineAmount",
    key: "FineAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:fine_list_table_column_PaidAmount"),
    dataIndex: "PaidAmount",
    key: "PaidAmount",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_camel_banned"),
    dataIndex: "IsCamelBanned",
    key: "camel_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IscamelBanned ? <Yes /> : <No />,
  },
  {
    title: t("common:search_camels_table_column_owner_banned"),
    dataIndex: "IsOwnerBanned",
    key: "owner_banned",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.IsOwnerBanned ? <Yes /> : <No />,
  },
  {
    title: t("common:age_breed_check_table_column_HoldResult"),
    dataIndex: "HoldResult",
    key: "HoldResult",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.HoldResult ? <Yes /> : <No />,
  },
];

export let camelFineListAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:search_camels_table_column_created_by"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_created_date"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_by"),
    dataIndex: "ModifiedBy",
    key: "ModifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_modified_date"),
    dataIndex: "ModifiedDate",
    key: "ModifiedDate",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {moment(text).format("DD/MM/YYYY") || " - "}
      </TableBlackText>
    ),
  },
];

export let camelTransferColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleVerificationClick: any
) => [
  {
    title: t("common:camels_transfer_table_column_TransferTypeString"),
    dataIndex: "TransferTypeString",
    key: "TransferTypeString",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || " - "}</TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Camel?.MicrochipNumber}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Camel?.CamelNameA
          : record?.Camel?.CamelNameE || record?.Camel?.CamelNameA || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:camels_transfer_table_column_FromOwner"),
    dataIndex: "FromOwner",
    key: "FromOwner",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.FromOwner?.ParticipantNameA
          : record?.FromOwner?.ParticipantNameE ||
            record?.FromOwner?.ParticipantNameA ||
            "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:camels_transfer_table_column_FromOwnerNo"),
    dataIndex: "FromOwnerNo",
    key: "FromOwnerNo",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.FromOwner?.DisplayParticipantNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:camels_transfer_table_column_ToOwner"),
    dataIndex: "ToOwner",
    key: "ToOwner",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.ToOwner?.ParticipantNameA
          : record?.ToOwner?.ParticipantNameE ||
            record?.ToOwner?.ParticipantNameA ||
            "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:camels_transfer_table_column_ToOwnerNo"),
    dataIndex: "ToOwnerNo",
    key: "ToOwnerNo",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ToOwner?.DisplayParticipantNumber || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:camels_transfer_table_column_TransferDate"),
    dataIndex: "TransferDate",
    key: "TransferDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:camels_transfer_table_column_CamelBlocked"),
    dataIndex: "CamelBlocked",
    key: "CamelBlocked",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.Camel?.IsBanned ? <Yes /> : <No />,
  },
  {
    title: "",
    dataIndex: "Action",
    key: "Action",
    render: (text: any, record: any, index: any) => (
      <Space>
        {(useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Create") ||
          useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit")) &&
        record?.TransferType === 2 &&
        record?.Camel?.IsTransferVerificationPending ? (
          <Tooltip placement="top" title={t("common:table_tooltip_verify")}>
            <Buttons.Ghost
              onClick={() => {
                handleVerificationClick(record?.TransferId);
              }}
            >
              <Icons.CircleTick />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];

export let camelTransferAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:renewal_request_table_column_Comments"),
    dataIndex: "Comments",
    key: "Comments",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:renewal_request_table_column_VerifiedBy"),
    dataIndex: "VerifiedBy",
    key: "VerifiedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:transfer_request_table_column_VerifiedDate"),
    dataIndex: "VerifiedDate",
    key: "VerifiedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
];

export let documentListColumns = (
  t: any,
  locale: any,
  handleDeleteDocument: any,
  handleDownloadDocument: any,
  documentDownloading: boolean,
  downloadingDocumentId: any
) => [
  {
    title: t("common:document_list_table_column_DocTypeName"),
    dataIndex: "DocTypeName",
    key: "DocTypeName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:document_list_table_column_DisplayDocumentName"),
    dataIndex: "DisplayDocumentName",
    key: "DisplayDocumentName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:document_list_table_column_Description"),
    dataIndex: "Description",
    key: "Description",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:document_list_table_column_fileSize"),
    dataIndex: "fileSize",
    key: "fileSize",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:document_list_table_column_CreatedBy"),
    dataIndex: "CreatedBy",
    key: "CreatedBy",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>{text || "-"}</TableBlackText>
    ),
  },
  {
    title: t("common:document_list_table_column_CreatedDate"),
    dataIndex: "CreatedDate",
    key: "CreatedDate",
    render: (text: any, record: any, index: any) =>
      text ? (
        <TableBlackText noWrap={false}>
          {moment(text).format("DD/MM/YYYY") || " - "}
        </TableBlackText>
      ) : (
        "-"
      ),
  },
  {
    title: t("common:document_list_table_column_Download"),
    dataIndex: "Download",
    key: "Download",
    render: (text: any, record: any, index: any) => (
      <Space>
        {documentDownloading && downloadingDocumentId === record?.Id ? (
          <Icons.Downloading />
        ) : (
          <Tooltip placement="top" title={t("common:table_tooltip_explore")}>
            <Buttons.Ghost onClick={() => handleDownloadDocument(record)}>
              <Icons.ImportDark />
            </Buttons.Ghost>
          </Tooltip>
        )}
      </Space>
    ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:document_delete_confirm_text")}
            onConfirm={() => handleDeleteDocument(record?.Id)}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.Trash />
          </Popconfirm>
        </Tooltip>
      </Space>
    ),
  },
];

export let tahjeenHoldResultResultColumns = (
  t: any,
  locale: any,
  pathname: any,
  handleClaimTahjeenHoldResult: any,
  handleValidateTahjeenHoldResult: any,
  handleCancelTahjeenHoldResult: any
) => [
  {
    title: t("common:age_breed_check_table_column_Event"),
    dataIndex: "Event",
    key: "Event",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Event?.EventsNameA
          : record?.RaceResult?.RegistartionDetails?.Event?.EventsNameE}
      </TableBlackText>
    ),
  },

  {
    title: t("common:age_breed_check_table_column_Races"),
    dataIndex: "Races",
    key: "Races",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Races?.RaceNameA
          : record?.RaceResult?.RegistartionDetails?.Races?.RaceNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_Round"),
    dataIndex: "Round",
    key: "Round",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Round?.RoundNameA
          : record?.RaceResult?.RegistartionDetails?.Round?.RoundNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:age_breed_check_table_column_CamelCategoryName"),
    dataIndex: "CamelCategoryName",
    key: "CamelCategoryName",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Camel?.CamelCategoryName ||
          "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:race_results_table_column_FinalRank"),
    dataIndex: "FinalRank",
    key: "FinalRank",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.FinalRank || " - "}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_camel_name"),
    dataIndex: locale === "ar" ? "CamelNameA" : "CamelNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Camel?.CamelNameA
          : record?.RaceResult?.RegistartionDetails?.Camel?.CamelNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:search_camels_table_column_microchip_number"),
    dataIndex: "MicrochipNumber",
    key: "microchip_number",
    render: (text: any, record: any, index: any) => (
      <TableGreyText>
        {record?.RaceResult?.RegistartionDetails?.Camel?.MicrochipNumber}
      </TableGreyText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {
          record?.RaceResult?.RegistartionDetails?.Participants
            ?.DisplayParticipantNumber
        }
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training__table_column_ParticipantName"),
    dataIndex: locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
    key: "camel_name",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.RaceResult?.RegistartionDetails?.Participants
              ?.ParticipantNameA
          : record?.RaceResult?.RegistartionDetails?.Participants
              ?.ParticipantNameE}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tahjeen_hold_result_table_column_PrizeAmount"),
    dataIndex: "OtherPrize",
    key: "OtherPrize",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.PrizeDetail?.CashAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tahjeen_hold_result_table_column_SettlementAmount"),
    dataIndex: "OtherPrize",
    key: "OtherPrize",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.PrizeDetail?.SettlementAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tahjeen_hold_result_table_column_ClaimSettlementAmount"),
    dataIndex: "OtherPrize",
    key: "OtherPrize",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.ClaimSettlementAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tahjeen_hold_result_table_column_PayableAmount"),
    dataIndex: "OtherPrize",
    key: "OtherPrize",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.PrizeDetail?.PayableAmount || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:re_rank_table_column_AgeCheckPending"),
    dataIndex: "AgeCheckPending",
    key: "AgeCheckPending",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.RaceResult?.RegistartionDetails?.Camel?.AgeCheckPending ? (
        <Yes />
      ) : (
        <No />
      ),
  },
  {
    title: t("common:re_rank_table_column_BreedCheckPending"),
    dataIndex: "BreedCheckPending",
    key: "BreedCheckPending",
    align: "center",
    render: (text: any, record: any, index: any) =>
      record?.RaceResult?.RegistartionDetails?.Camel?.BreedCheckPending ? (
        <Yes />
      ) : (
        <No />
      ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        <Tooltip placement="top" title={t("common:table_tooltip_claim")}>
          <Popconfirm
            placement="bottom"
            title={t("common:popup_confirm_alert_text")}
            description={t("common:tahjeen_hold_result_claim_confirm_text")}
            onConfirm={() => {
              handleClaimTahjeenHoldResult(record?.RaceResult?.Id);
            }}
            okText={t("common:popup_confirm_ok_text")}
            cancelText={t("common:popup_confirm_cancel_text")}
            loading={false}
          >
            <Icons.Claim />
          </Popconfirm>
        </Tooltip>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Edit") &&
        record?.RaceResult?.ClaimStatus == 0 &&
        record?.RaceResult?.Status == 5 ? (
          <Tooltip placement="top" title={t("common:table_tooltip_validate")}>
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t(
                "common:tahjeen_hold_result_validate_confirm_text"
              )}
              onConfirm={() => {
                handleValidateTahjeenHoldResult(record?.RaceResult?.Id);
              }}
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}
            >
              <Icons.Validate />
            </Popconfirm>
          </Tooltip>
        ) : null}
        <Tooltip placement="top" title={t("common:table_tooltip_cancel")}>
          <Buttons.Ghost
            onClick={() => {
              handleCancelTahjeenHoldResult(record?.RaceResult?.Id);
            }}
          >
            <Icons.Cancel />
          </Buttons.Ghost>
        </Tooltip>
      </Space>
    ),
  },
];

export let tahjeenHoldResultResultAdditionalColumns = (t: any, locale: any) => [
  {
    title: t("common:tahjeen_hold_result_table_column_AccountCode"),
    dataIndex: "AccountCode",
    key: "AccountCode",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Event?.AccountCode || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tahjeen_hold_result_table_column_AgeCheckContact"),
    dataIndex: "AgeCheckContact",
    key: "AgeCheckContact",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Camel?.AgeCheckContact || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:tahjeen_hold_result_table_column_BreedCheckContact"),
    dataIndex: "BreedCheckContact",
    key: "BreedCheckContact",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.RaceResult?.RegistartionDetails?.Camel?.BreedCheckContact ||
          "-"}
      </TableBlackText>
    ),
  },
];
export let tarsisParticipantTrainerListColumns = (
  t: any,
  locale: any,
  pathname: string,
  handleDelete: any
) => [
  {
    title: t("common:manage_mobile_users_table_column_participant_number"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Participant?.DisplayParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:manage_mobile_users_table_column_participant_name"),
    dataIndex: "ParticipantNameA",
    key: "ParticipantNameA",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Participant?.ParticipantNameA ||
            record?.Participant?.ParticipantNameE
          : record?.Participant?.ParticipantNameE ||
            record?.Participant?.ParticipantNameA}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training_camel_details_label_TrainerNumber"),
    dataIndex: "DisplayParticipantNumber",
    key: "DisplayParticipantNumber",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {record?.Trainer?.DisplayParticipantNumber || "-"}
      </TableBlackText>
    ),
  },
  {
    title: t("common:self_training_camel_details_label_TrainerName"),
    dataIndex: "ParticipantNameA",
    key: "ParticipantNameA",
    render: (text: any, record: any, index: any) => (
      <TableBlackText noWrap={false}>
        {locale === "ar"
          ? record?.Trainer?.ParticipantNameA ||
            record?.Trainer?.ParticipantNameE
          : record?.Trainer?.ParticipantNameE ||
            record?.Trainer?.ParticipantNameA}
      </TableBlackText>
    ),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (text: any, record: any, index: any) => (
      <Space size={"middle"}>
        {useCreateEditDeleteAccess(_.trimStart(pathname, "/"), "Delete") ? (
          <Tooltip placement="top" title={t("common:table_tooltip_delete")}>
            <Buttons.Ghost onClick={() => handleDelete(record)}>
              <Icons.Trash />
            </Buttons.Ghost>
          </Tooltip>
        ) : null}
      </Space>
    ),
  },
];
