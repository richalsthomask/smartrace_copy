import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import BannedCamelFormModal from "./BannedCamelFormModal";
import React, { Fragment, useEffect, useState } from "react";
import BannedCamelEditFormModal from "./BannedCamelEditFormModal";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import {
  bannedCamelsAdditionalColumns,
  bannedCamelsColumns,
} from "../../../lib/columns";
import {
  deleteBanTransaction,
  getBanTransactionById,
  getBannedCamels,
} from "../../../store/slices/bannedCamelSlice";
import {
  formModalTwoToggler,
  getBanTransactionReason,
} from "../../../store/slices/commonSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { Active, Available, Deleted, Inactive, No, Yes } from "../../Statuses";
import { Space } from "antd";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import Tooltip from "../../CustomTooltip";
import Buttons from "../../Buttons";
import Icons from "../../Icons";
import Popconfirm from "../../CustomPopconfirm";

function BannedCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleBannedCamelIdClick = (id: any) => {
    dispatch(
      getBanTransactionById({
        banTransactionId: id,
      }) as any
    );
    dispatch(getBanTransactionReason({}) as any);
    dispatch(formModalTwoToggler(true));
  };

  const handleDeleteBannedCamel = async (id: any) => {
    const resultAction = await dispatch(
      deleteBanTransaction({ Id: id }) as any
    );
    if (deleteBanTransaction.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:banned_camel_delete_success"),
          type: "success",
        })
      );
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [columns, setColumns] = useState(
    bannedCamelsColumns(
      t,
      router?.locale,
      router?.pathname,
      handleBannedCamelIdClick,
      handleDeleteBannedCamel
    )
  );

  const {
    bannedCamels,
    fetchingStatus,
    TotalRecords,
    filters: bannedCamelFilters,
  } = useSelector((state: any) => state.bannedCamel);

  useEffect(() => {
    if (!_.isEmpty(bannedCamelFilters)) {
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
      getBannedCamels({
        ...bannedCamelFilters,
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = bannedCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `BannedCamels_${date}`, `Sheet`);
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
      <SelectParticipantAndCamel type="bannedcamel" />
      <DevExpressTable
        data={bannedCamels?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            IsCamelBannedLabel: val.IsCamelBanned
              ? t("statuses_text_yes")
              : t("statuses_text_no"),
            IsDeletedLabel: val.IsDeleted
              ? t("common:statuses_text_deleted")
              : t("common:statuses_text_available"),
            IsActiveLabel: val.IsActive
              ? t("common:statuses_text_active")
              : t("common:statuses_text_inactive"),
          })
        )}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_camels_found")}
        tableTitle={t("common:banned_camel_card_title")}
        tableSubTitle={t("common:banned_camel_card_sub_title") ?? ""}
        columns={[
          {
            label: t("common:banned_camels_table_column_camel_id"),
            value: "CamelId",
          },
          {
            label: t("common:self_training__table_column_camel_name"),
            value: router?.locale === "ar" ? "CamelNameA" : "CamelNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.CamelNameE ||
                  cellData?.data?.CamelNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_microchip_number"),
            value: "MicrochipNumber",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:search_camels_table_column_age"),
            value: "AgeName",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:search_camels_table_column_gender"),
            value: "GenderName",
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
                {cellData.text || " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:banned_camels_table_column_BanReasonDescription"),
            value: "BanReasonDescription",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:banned_camels_table_column_camel_banned"),
            value: "IsCamelBannedLabel",
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.IsCamelBanned ? <Yes /> : <No />}
              </TableBlackText>
            ),
          },
          {
            label: t("common:banned_camels_table_column_camel_deleted"),
            value: "IsDeletedLabel",
            alignment: "center",
            filterOperations: ["startswith"],
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.IsDeleted ? <Deleted /> : <Available />}
              </TableBlackText>
            ),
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
            filterOperations: ["startswith"],
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.IsActive ? <Active /> : <Inactive />}
              </TableBlackText>
            ),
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
                  // && !record?.IsDeleted && record?.IsActive
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_edit")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleBannedCamelIdClick(cellData?.data.Id);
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
                  // && !record?.IsDeleted && record?.IsActive
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_delete")}
                  >
                    <Popconfirm
                      placement="bottom"
                      title={t("common:popup_confirm_alert_text")}
                      description={t("common:banned_camel_delete_confirm_text")}
                      onConfirm={() =>
                        handleDeleteBannedCamel(cellData?.data?.Id)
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
                {cellData.text || " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_modified_by"),
            value: "ModifiedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_modified_date"),
            value: "ModifiedDate",
            visible: false,
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.ModifiedDate
                  ? moment(cellData?.data?.ModifiedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:banned_camel_card_title")}
            subTitle={`${t("common:banned_camel_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={bannedCamelsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : bannedCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={bannedCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <BannedCamelFormModal />
      <BannedCamelEditFormModal />
    </Fragment>
  );
}

export default BannedCamel;
