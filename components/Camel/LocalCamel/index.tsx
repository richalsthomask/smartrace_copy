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
import LocalCamelFormModal from "./LocalCamelFormModal";
import React, { Fragment, useEffect, useState } from "react";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  localCamelsAdditionalColumns,
  localCamelsColumns,
} from "../../../lib/columns";
import {
  deleteLocalCamels,
  getLocalCamels,
} from "../../../store/slices/localCamelSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { Active, Inactive } from "../../Statuses";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import Icons from "../../Icons";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";

function LocalCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const deleteLocalCamelsById = async (id: any) => {
    const resultAction = await dispatch(deleteLocalCamels({ Id: id }) as any);
    if (deleteLocalCamels.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:local_camel_single_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    localCamelsColumns(
      t,
      router?.locale,
      router.pathname,
      deleteLocalCamelsById
    )
  );

  const {
    localCamels,
    fetchingStatus,
    TotalRecords,
    filters: localCamelFilters,
  } = useSelector((state: any) => state.localCamel);

  useEffect(() => {
    if (!_.isEmpty(localCamelFilters)) {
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
      getLocalCamels({
        ...localCamelFilters,
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = localCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `LocalCamels_${date}`, `Sheet`);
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
      <SelectParticipantAndCamel type="localcamel" />
      <DevExpressTable
        data={localCamels?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            StatusLabel:
              val.Status === 1
                ? t("common:statuses_text_active")
                : t("common:statuses_text_inactive"),
          })
        )}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_camels_found")}
        tableTitle={t("common:local_camel_card_title")}
        tableSubTitle={t("common:local_camel_card_sub_title") ?? ""}
        columns={[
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
            value: "MicroChipNo",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:self_training__table_column_ParticipantNumber"),
            value: "ParticipantNumber",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:self_training__table_column_ParticipantName"),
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
            label: t("common:self_training__table_table_StatusName"),
            value: "StatusLabel",
            alignment: "center",
            filterOperations: ["startswith"],
            cellRender: (cellData: any) =>
              cellData?.data?.Status == 1 ? <Active /> : <Inactive />,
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
            label: "",
            value: "DeleteQualification",
            allowFiltering: false,
            cellRender: (cellData: any) =>
              useCreateEditDeleteAccess(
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
                      "common:local_camel_single_delete_confirm_text"
                    )}
                    onConfirm={() => deleteLocalCamelsById(cellData?.data?.Id)}
                    okText={t("common:popup_confirm_ok_text")}
                    cancelText={t("common:popup_confirm_cancel_text")}
                    loading={false}
                  >
                    <Icons.Trash />
                  </Popconfirm>
                </Tooltip>
              ) : null,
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
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:local_camel_card_title")}
            subTitle={`${t("common:local_camel_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={localCamelsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : localCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={localCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <LocalCamelFormModal />
    </Fragment>
  );
}

export default LocalCamel;
