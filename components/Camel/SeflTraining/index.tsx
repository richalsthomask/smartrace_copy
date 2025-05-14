import moment from "moment";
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
import SelfTrainingFormModal from "./SelfTrainingFormModal";
import React, { Fragment, useEffect, useState } from "react";
import { exportTableToExcel } from "../../../lib/exportUtils";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import {
  deleteSelfTrainCamel,
  getSelfTrainList,
} from "../../../store/slices/selfTrainingSlice";
import {
  selfTrainingCamelsAdditionalColumns,
  selfTrainingCamelsColumns,
} from "../../../lib/columns";
import _ from "lodash";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { Active, Inactive, No, Yes } from "../../Statuses";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import Icons from "../../Icons";

function SelfTraining() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [fetchDataNow, setFetchDataNow] = useState(false);

  const deleteSelfTrainById = async (id: any) => {
    const resultAction = await dispatch(
      deleteSelfTrainCamel({ Id: id }) as any
    );
    if (deleteSelfTrainCamel.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:self_train_single_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    selfTrainingCamelsColumns(
      t,
      router?.locale,
      router?.pathname,
      deleteSelfTrainById
    )
  );

  const {
    selfTrainCamels,
    fetchingStatus,
    TotalRecords,
    filters: selfTrainFilters,
  } = useSelector((state: any) => state.selfTraining);

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  useEffect(() => {
    if (fetchDataNow && !_.isEmpty(selfTrainFilters)) {
      fetchData();
    }
  }, [currentPage, pageSize, fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getSelfTrainList({
        ...selfTrainFilters,
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = selfTrainCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `SelfTrainedCamels_${date}`, `Sheet`);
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
      <SelectParticipantAndCamel type="selfTrains" />
      <DevExpressTable
        data={selfTrainCamels?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            StatusLabel:
              val.Status === 1
                ? t("statuses_text_active")
                : t("statuses_text_inactive"),
            LockLabel: val.Lock
              ? t("statuses_text_yes")
              : t("statuses_text_no"),
          })
        )}
        loading={fetchingStatus === "loading"}
        tableTitle={t("common:self_training_card_title")}
        tableSubTitle={t("common:self_training_card_sub_title") ?? ""}
        emptyTableMessage={t("common:no_camels_found")}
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
            value: "DisplayParticipantNumber",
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
            label: t("common:self_training__table_column_ApplicantName"),
            value: "ApplicantName",
          },
          {
            label: t("common:sself_training__table_table_column_age"),
            value: "CamelAge",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || "_"}</TableGreyText>
            ),
          },
          {
            label: t("common:self_training__table_table_Season"),
            value: "Season",
          },
          {
            label: t("common:self_training__table_table_StatusName"),
            value: "StatusLabel",
            alignment: "center",
            filterOperations: ["startswith"],
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.Status === 1 ? <Active /> : <Inactive />}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_Lock"),
            value: "LockLabel",
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.Lock ? <Yes /> : <No />}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_source"),
            value: "Source",
          },
          {
            label: t("common:self_training__table_column_created_date"),
            value: "CreatedDate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.CreatedDate
                  ? moment(cellData?.data?.CreatedDate).format("DD/MM/YYYY")
                  : "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_created_by"),
            value: "CreatedBy",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: "",
            value: "DeleteQualification",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Delete"
                ) &&
                cellData?.data?.Status == 1 &&
                cellData?.data?.Source === "DXB" ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_delete")}
                  >
                    <Popconfirm
                      placement="bottom"
                      title={t("common:popup_confirm_alert_text")}
                      description={t(
                        "common:self_train_single_delete_confirm_text"
                      )}
                      onConfirm={() => deleteSelfTrainById(cellData?.data?.Id)}
                      okText={t("common:popup_confirm_ok_text")}
                      cancelText={t("common:popup_confirm_cancel_text")}
                      loading={false}
                    >
                      <Icons.Trash />
                    </Popconfirm>
                  </Tooltip>
                ) : null}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_ContactNumber"),
            value: "ApplicantContact",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_LockDate"),
            value: "LockDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.LockDate
                  ? moment(cellData?.data?.LockDate).format("DD/MM/YYYY")
                  : "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_modified_by"),
            value: "ModifiedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_modified_date"),
            value: "ModifiedDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.ModifiedDate
                  ? moment(cellData?.data?.ModifiedDate).format("DD/MM/YYYY")
                  : "-"}
              </TableBlackText>
            ),
          },
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:self_training_card_title")}
            subTitle={`${t("common:self_training_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={selfTrainingCamelsAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : selfTrainCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={selfTrainCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
        <SelfTrainingFormModal />
      </Card> */}
    </Fragment>
  );
}

export default SelfTraining;
