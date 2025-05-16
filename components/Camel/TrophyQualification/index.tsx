import _ from "lodash";
import Buttons from "../../Buttons";
import NotFound from "../../NotFound";
import FilterForm from "./FilterForm";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import React, { Fragment, useEffect, useState } from "react";
import Popconfirm from "../../../components/CustomPopconfirm";
import {
  documentUploadFormToggler,
  documentViewerToggler,
  getCamelAgeList,
} from "../../../store/slices/commonSlice";
import TrophyQualificationFormModal from "./TrophyQualificationFormModal";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  trophyQualificationAdditionalColumns,
  trophyQualificationColumns,
} from "../../../lib/columns";
import {
  bulkDeleteTrophyQualification,
  deleteTrophyQualification,
  getTrophyQualifiedCamelList,
  trophyQualificationStatusUpdate,
} from "../../../store/slices/trophyQualificationSlice";
import DocumentUpload from "../../DocumentUpload";
import DocumentViewer from "../../DocumentViewer";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import moment from "moment";
import Tooltip from "../../CustomTooltip";
import Icons from "../../Icons";
import { Space } from "antd";

function TrophyQualification() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCamelAgeList({}) as any);
  }, [dispatch]);

  const {
    trophyQualifiedCamels,
    fetchingStatus,
    TotalRecords,
    filters: trophyQualifiedCamelFilters,
    statusUpdateLoader,
  } = useSelector((state: any) => state.trophyQualification);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedTrophyQualificationId, setSelectedTrophyQualificationId] =
    useState<any>(null);

  const deleteTrophyQualificationById = async (id: any) => {
    const resultAction = await dispatch(
      deleteTrophyQualification({ Id: id }) as any
    );
    if (deleteTrophyQualification.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:trophy_qualification_singl_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleTrophyQualifiedCamelStatus = async (camel: any) => {
    const resultAction = await dispatch(
      trophyQualificationStatusUpdate({ Id: camel?.IdLong }) as any
    );
    if (trophyQualificationStatusUpdate.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            camel?.Status === 1
              ? t("common:trophy_qualified_deactivate_success")
              : t("common:trophy_qualified_activate_success"),
          type: "success",
        })
      );
    }
  };

  const handleDocumentAddClick = (id: any) => {
    setSelectedTrophyQualificationId(id);
    dispatch(documentUploadFormToggler(true));
  };

  const handleDocumentViewerClick = (id: any) => {
    setSelectedTrophyQualificationId(id);
    dispatch(documentViewerToggler(true));
  };

  const [columns, setColumns] = useState(
    trophyQualificationColumns(
      t,
      router?.locale,
      router?.pathname,
      deleteTrophyQualificationById,
      handleTrophyQualifiedCamelStatus,
      statusUpdateLoader,
      handleDocumentAddClick,
      handleDocumentViewerClick
    )
  );

  useEffect(() => {
    if (!_.isEmpty(trophyQualifiedCamelFilters)) {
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
      getTrophyQualifiedCamelList({
        ...trophyQualifiedCamelFilters,
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    console.log("selectedRowKeys changed: ", newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const bulkDelete = async () => {
    const data = {
      BulkIds: _.join(selectedRowKeys, ";"),
    };
    const resultAction = await dispatch(
      bulkDeleteTrophyQualification(data) as any
    );
    if (bulkDeleteTrophyQualification.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:trophy_qualification_bulk_deleted_successfully"),
          type: "success",
        })
      );
    }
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
        keyExpr="IdLong"
        data={trophyQualifiedCamels}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_camels_found")}
        tableTitle={t("common:trophy_qualification_card_title")}
        tableSubTitle={t("common:trophy_qualification_card_sub_title") ?? ""}
        selectedRows={selectedRowKeys}
        setSelectedRows={onSelectChange}
        additionalButtons={
          <Fragment>
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Delete"
            ) && selectedRowKeys.length > 0 ? (
              <Popconfirm
                placement="bottom"
                description={t(
                  "common:trophy_qualification_bulk_delete_confirm_text"
                )}
                onConfirm={bulkDelete}
                okText={t("common:popup_confirm_ok_text")}
                cancelText={t("common:popup_confirm_cancel_text")}
                loading={false}
              >
                <Buttons.Button filled={false}>
                  {t("common:btn_text_bulk_delete")}
                </Buttons.Button>
              </Popconfirm>
            ) : null}
          </Fragment>
        }
        columns={[
          {
            label: t("common:trophy_qualification_table_column_camelId"),
            value: "Camel.Id",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:self_training__table_column_camel_name"),
            value:
              router?.locale === "ar" ? "Camel.CamelNameA" : "Camel.CamelNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Camel?.CamelNameE ||
                  cellData?.data?.Camel?.CamelNameA ||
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
            label: t("common:search_camels_table_column_category"),
            value: "CamelCategoryName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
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
            label: t("common:trophy_qualification_table_column_Event"),
            value:
              router?.locale === "ar"
                ? "Events.EventsNameA"
                : "Events.EventsNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Events?.EventsNameE ||
                  cellData?.data?.Events?.EventsNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_Race"),
            value:
              router?.locale === "ar" ? "Race.RaceNameA" : "Race.RaceNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Race?.RaceNameE ||
                  cellData?.data?.Race?.RaceNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_Track"),
            value:
              router?.locale === "ar" ? "Race.TrackNameA" : "Race.TrackNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Race?.TrackNameE ||
                  cellData?.data?.Race?.TrackNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_RaceDate"),
            value: "Race.RaceExecutiondate",
            dataType: "date",

            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.Race?.RaceExecutiondate
                  ? moment(cellData?.data?.Race?.RaceExecutiondate).format(
                      "DD/MM/YYYY"
                    )
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_Round"),
            value:
              router?.locale === "ar" ? "Round.RoundNameA" : "Round.RoundNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Round?.RoundNameE ||
                  cellData?.data?.Round?.RoundNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_Status"),
            value: "Status",
            allowFiltering: false,
            cellRender: (cellData: any) =>
              cellData?.data?.Status === 1 ? (
                <Tooltip placement="top" title={cellData?.data?.StatusName}>
                  <Popconfirm
                    placement="bottom"
                    title={t("common:popup_confirm_alert_text")}
                    description={t(
                      "common:trophy_qualified_deactivate_confirm_text"
                    )}
                    onConfirm={() =>
                      handleTrophyQualifiedCamelStatus(cellData?.data)
                    }
                    okText={t("common:popup_confirm_ok_text")}
                    cancelText={t("common:popup_confirm_cancel_text")}
                    loading={statusUpdateLoader === "loading"}
                  >
                    <Icons.SuccessFilled />
                  </Popconfirm>
                </Tooltip>
              ) : (
                <Tooltip placement="top" title={cellData?.data?.StatusName}>
                  <Popconfirm
                    placement="bottom"
                    title={t("common:popup_confirm_alert_text")}
                    description={t(
                      "common:trophy_qualified_activate_confirm_text"
                    )}
                    onConfirm={() =>
                      handleTrophyQualifiedCamelStatus(cellData?.data)
                    }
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
            label: t("common:trophy_qualification_table_column_Docs"),
            value: "Documents",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_add_new")}
                >
                  <Buttons.Ghost
                    onClick={() => handleDocumentAddClick(cellData?.data?.Id)}
                  >
                    <Icons.AddGrid />
                  </Buttons.Ghost>
                </Tooltip>
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_explore")}
                >
                  <Buttons.Ghost
                    onClick={() =>
                      handleDocumentViewerClick(cellData?.data?.Id)
                    }
                  >
                    <Icons.ImportDark />
                  </Buttons.Ghost>
                </Tooltip>
              </Space>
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
                      "common:trophy_qualification_single_delete_confirm_text"
                    )}
                    onConfirm={() =>
                      deleteTrophyQualificationById(cellData?.data?.IdLong)
                    }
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
            title={t("common:trophy_qualification_card_title")}
            subTitle={`${t("common:trophy_qualification_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={() => {}}
            additionalColumns={trophyQualificationAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={
              <Fragment>
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Delete"
                ) && selectedRowKeys.length > 0 ? (
                  <Popconfirm
                    placement="bottom"
                    description={t(
                      "common:trophy_qualification_bulk_delete_confirm_text"
                    )}
                    onConfirm={bulkDelete}
                    okText={t("common:popup_confirm_ok_text")}
                    cancelText={t("common:popup_confirm_cancel_text")}
                    loading={false}
                  >
                    <Buttons.Button filled={false}>
                      {t("common:btn_text_bulk_delete")}
                    </Buttons.Button>
                  </Popconfirm>
                ) : null}
              </Fragment>
            }
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : trophyQualifiedCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={trophyQualifiedCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { IdLong: any }) => row.IdLong}
            rowSelection={rowSelection}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <TrophyQualificationFormModal />
      <DocumentUpload
        keyValue={selectedTrophyQualificationId}
        docSource="CTQ"
      />
      <DocumentViewer
        keyValue={selectedTrophyQualificationId}
        docSource="AGC"
      />
    </Fragment>
  );
}

export default TrophyQualification;
