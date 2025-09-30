import moment from "moment";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import React, { Fragment, useEffect, useState } from "react";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import ExtraContent from "../../Camel/ExtraContent";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import {
  deleteBanTransaction,
  getBanTransactionById,
  getBannedParticipants,
} from "../../../store/slices/bannedParticipantSlice";
import {
  bannedParticipantsAdditionalColumns,
  bannedParticipantsColumns,
} from "../../../lib/columns";
import BannedParticipantFormModal from "./BannedParticipantFormModal";
import _ from "lodash";
import FilterForm from "./FilterForm";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  formModalTwoToggler,
  getBanTransactionReason,
} from "../../../store/slices/commonSlice";
import BannedParticipantEditFormModal from "./BannedParticipantEditFormModal";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableYellowText } from "../../Titles";
import { Active, Available, Deleted, Inactive } from "../../Statuses";
import { Space } from "antd";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import Tooltip from "../../CustomTooltip";
import Buttons from "../../Buttons";
import Icons from "../../Icons";
import Popconfirm from "../../CustomPopconfirm";
import { object } from "yup";

function BannedParticipants() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleEditBannedParticipant = (bannedParticipant: any) => {
    dispatch(
      getBanTransactionById({
        banTransactionId: bannedParticipant?.Id,
      }) as any
    );
    dispatch(getBanTransactionReason({}) as any);
    dispatch(formModalTwoToggler(true));
  };

  const handleDeleteBannedParticipant = async (bannedParticipant: any) => {
    const resultAction = await dispatch(
      deleteBanTransaction({ Id: bannedParticipant?.Id }) as any
    );
    if (deleteBanTransaction.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:banned_participant_delete_success"),
          type: "success",
        })
      );
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [columns, setColumns] = useState(
    bannedParticipantsColumns(
      t,
      router?.locale,
      router?.pathname,
      handleEditBannedParticipant,
      handleDeleteBannedParticipant
    )
  );

  const {
    bannedParticipants,
    fetchingStatus,
    TotalRecords,
    filters: bannedParticipantFilters,
  } = useSelector((state: any) => state.bannedParticipant);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");

    const filteredData = bannedParticipants.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `BannedParticipants_${date}`, `Sheet`);
  };

  useEffect(() => {
    if (Object.values(bannedParticipantFilters).find((x) => x !== "")) {
      fetchData();
    }
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getBannedParticipants({
        ...bannedParticipantFilters,
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
  };

  return (
    <Fragment>
      <FilterForm />
      <DevExpressTable
        data={bannedParticipants?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            IsDeletedLabel: val.IsDeleted
              ? t("common:statuses_text_deleted")
              : t("common:statuses_text_available"),
            IsActiveLabel: val.IsActive
              ? t("common:statuses_text_active")
              : t("common:statuses_text_inactive"),
          })
        )}
        keyExpr="ParticipantId"
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_participants_found")}
        tableTitle={t("common:banned_participant_card_title")}
        tableSubTitle={t("common:banned_participant_card_sub_title") ?? ""}
        columns={[
          {
            label: t("common:participant_table_column_ParticipantNumber"),
            value: "DisplayParticipantNumber",
            cellRender: (cellData: any) => (
              <TableYellowText>{cellData?.text}</TableYellowText>
            ),
          },
          {
            label: t("common:participant_table_column_ParticipantName"),
            value:
              router?.locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.ParticipantNameE ||
                  cellData?.data?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:banned_camels_table_column_PeriodFrom"),
            value: "PeriodFrom",
            dataType: "date",

            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.PeriodFrom
                  ? moment(cellData?.data?.PeriodFrom).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:banned_camels_table_column_PeriodTo"),
            value: "PeriodTo",
            dataType: "date",

            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.PeriodTo
                  ? moment(cellData?.data?.PeriodTo).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:banned_camels_table_column_BanReasonName"),
            value: "BanReasonName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:banned_camels_table_column_BanReasonDescription"),
            value: "BanReasonDescription",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:banned_camels_table_column_camel_deleted"),
            value: "IsDeletedLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsDeleted ? <Deleted /> : <Available />,
          },
          {
            label: t("common:search_camels_table_column_created_date"),
            value: "CreatedDate",
            dataType: "date",

            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.CreatedDate
                  ? moment(cellData?.data?.CreatedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_source"),
            value: "Source",
          },
          {
            label: t("common:banned_camels_table_column_camel_active"),
            value: "IsActiveLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsActive ? <Active /> : <Inactive />,
          },
          {
            label: "",
            value: "DeleteQualification",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                ) && cellData?.data?.Source === "DXB" ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_edit")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleEditBannedParticipant(cellData?.data);
                      }}
                    >
                      <Icons.EditTwo />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Delete"
                ) && cellData?.data?.Source === "DXB" ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_delete")}
                  >
                    <Popconfirm
                      placement="bottom"
                      title={t("common:popup_confirm_alert_text")}
                      description={t(
                        "common:banned_participant_delete_confirm_text"
                      )}
                      onConfirm={() =>
                        handleDeleteBannedParticipant(cellData?.data)
                      }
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
          {
            label: t("common:search_camels_table_column_created_by"),
            value: "CreatedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_modified_by"),
            value: "ModifiedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_modified_date"),
            value: "ModifiedDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.ModifiedDate
                  ? moment(cellData?.data?.ModifiedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_Id"),
            value: "ParticipantNumber",
            alignment: "center",
            visible: false,
            cellRender: (cellData: any) => (
              <TableYellowText>{cellData.text || "-"}</TableYellowText>
            ),
          },
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:banned_participant_card_title")}
            subTitle={`${t("common:banned_participant_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={bannedParticipantsAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : bannedParticipants?.length < 1 ? (
          <NotFound description={t("common:no_participants_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={bannedParticipants}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <BannedParticipantFormModal />
      <BannedParticipantEditFormModal fetchData={fetchData} />
    </Fragment>
  );
}

export default BannedParticipants;
