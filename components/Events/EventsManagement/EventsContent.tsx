import React, { useEffect, useState } from "react";
import Card from "../../../components/CustomCard";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import CardTitle from "../../CustomCard/CardTitle";
import Buttons from "../../Buttons";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import moment from "moment";
import Table from "../../../components/CustomTable";
import ExtraContent from "../../Camel/ExtraContent";
import { eventsAdditionalColumns, eventsColumns } from "../../../lib/columns";
import {
  deleteEvents,
  getEventsById,
  getEventsList,
  resetEventDetail,
} from "../../../store/slices/eventsSlice";
import {
  formModalToggler,
  tabSwitcher,
} from "../../../store/slices/commonSlice";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText, TableYellowText } from "../../Titles";
import { No, Yes } from "../../Statuses";
import { Space } from "antd";
import Icons from "../../Icons";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";

function EventsContent({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setIsRaceTabActive,
  setSelectedEvent,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setIsRaceTabActive: any;
  setSelectedEvent: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleEventNameClick = (event: any) => {
    setIsRaceTabActive(true);
    setSelectedEvent(event);
  };

  const handleEditEvent = (event: any) => {
    dispatch(formModalToggler(true));
    dispatch(
      getEventsById({
        eventId: event?.Id,
      }) as any
    );
  };

  const deleteEventById = async (event: any) => {
    const resultAction = await dispatch(deleteEvents({ Id: event }) as any);
    if (deleteEvents.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:events_delete_successfully"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    eventsColumns(
      t,
      router?.locale,
      router?.pathname,
      handleEventNameClick,
      handleEditEvent,
      deleteEventById
    )
  );

  const { events, eventsStatus, TotalRecords } = useSelector(
    (state: any) => state.events
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = events.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `EventList_${date}`, `Sheet`);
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

  useEffect(() => {
    fetchData();
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getEventsList({
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  return (
    // <>  <Card
    //     title={
    //       <CardTitle title={t("common:events_card_title")} subTitle={false} />
    //     }
    //     extra={
    //       <ExtraContent
    //         columns={columns}
    //         setColumns={setColumns}
    //         handleExportClick={handleExportClick}
    //         additionalColumns={eventsAdditionalColumns(t, router?.locale)}
    //         additionalButtons={
    //           useCreateEditDeleteAccess(
    //             _.trimStart(router.pathname, "/"),
    //             "Create"
    //           ) ? (
    //             <Buttons.Button
    //               onClick={() => {
    //                 dispatch(resetEventDetail());
    //                 dispatch(formModalToggler(true));
    //               }}
    //             >
    //               {t("common:btn_text_new_event")}
    //             </Buttons.Button>
    //           ) : null
    //         }
    //       />
    //     }
    //   >
    //     {eventsStatus === "loading" ? (
    //       <TableLoader />
    //     ) : events?.length < 1 ? (
    //       <NotFound description={t("common:no_events")} />
    //     ) : (
    //       <Table
    //         columns={columns}
    //         dataSource={events}
    //         scroll={{ x: 1000 }}
    //         currentPage={currentPage}
    //         onChange={handleTableChange}
    //         rowKey={(row: { Id: any }) => row.Id}
    //         pagination={paginationConfig}
    //       />
    //     )}
    //   </Card>
    // </>
    <DevExpressTable
      data={events?.map((val: { [x: string]: any; IsActive: boolean }) => ({
        ...val,
        IsMultiRegistrationLabel: val.IsMultiRegistration
          ? t("statuses_text_yes")
          : t("statuses_text_no"),
        LocalRegistrationOnlyLabel: val.LocalRegistrationOnly
          ? t("statuses_text_yes")
          : t("statuses_text_no"),
        TransferVerificationRequiredLabel: val.TransferVerificationRequired
          ? t("statuses_text_yes")
          : t("statuses_text_no"),
      }))}
      additionalButtons={
        useCreateEditDeleteAccess(
          _.trimStart(router.pathname, "/"),
          "Create"
        ) ? (
          <Buttons.Button
            onClick={() => {
              dispatch(resetEventDetail());
              dispatch(formModalToggler(true));
            }}
          >
            {t("common:btn_text_new_event")}
          </Buttons.Button>
        ) : null
      }
      loading={eventsStatus === "loading"}
      emptyTableMessage={t("common:no_camels_transfer_history_found")}
      tableTitle={t("common:events_card_title")}
      tableSubTitle={false}
      columns={[
        {
          label: t("common:events_table_column_Event"),
          value: router?.locale === "ar" ? "EventsNameA" : "EventsNameE",
          cellRender: (cellData: any) => (
            <Buttons.Ghost onClick={() => handleEventNameClick(cellData?.data)}>
              <TableYellowText>
                {cellData.text ||
                  cellData?.data?.EventsNameE ||
                  cellData?.data?.EventsNameA ||
                  "-"}
              </TableYellowText>
            </Buttons.Ghost>
          ),
        },
        {
          label: t("common:events_table_column_Season"),
          value: "Season",
          cellRender: (cellData: any) => (
            <TableGreyText>{cellData.text || "-"}</TableGreyText>
          ),
        },
        {
          label: t("common:events_table_column_StartDate"),
          value: "StartDate",
          dataType: "date",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData?.data?.StartDate
                ? moment(cellData?.data?.StartDate).format("DD/MM/YYYY")
                : " - "}
            </TableBlackText>
          ),
        },
        {
          label: t("common:events_table_column_EndDate"),
          value: "EndDate",
          dataType: "date",

          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData?.data?.EndDate
                ? moment(cellData?.data?.EndDate).format("DD/MM/YYYY")
                : " - "}
            </TableBlackText>
          ),
        },
        {
          label: t("common:events_table_column_EventTypeName"),
          value: "EventTypeName",
          cellRender: (cellData: any) => (
            <TableGreyText>{cellData.text || "-"}</TableGreyText>
          ),
        },
        {
          label: t("common:events_table_column_EventStatusName"),
          value: "EventStatusName",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:events_table_column_IsMultiRegistration"),
          value: "IsMultiRegistrationLabel",
          alignment: "center",
          cellRender: (cellData: any) =>
            cellData?.data?.IsMultiRegistration ? <Yes /> : <No />,
        },
        {
          label: t("common:events_table_column_AccountCode"),
          value: "AccountCode",
          cellRender: (cellData: any) => (
            <TableGreyText>{cellData.text || "-"}</TableGreyText>
          ),
        },
        {
          label: t("common:events_table_column_LocalRegistrationOnly"),
          value: "LocalRegistrationOnlyLabel",
          alignment: "center",
          cellRender: (cellData: any) =>
            cellData?.data?.LocalRegistrationOnly ? <Yes /> : <No />,
        },
        {
          label: t("common:events_table_column_TransferVerificationRequired"),
          value: "TransferVerificationRequiredLabel",
          alignment: "center",
          cellRender: (cellData: any) =>
            cellData?.data?.TransferVerificationRequired ? <Yes /> : <No />,
        },
        {
          label: t("common:events_table_column_NumberOfRaces"),
          value: "NumberOfRaces",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "0"}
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
              ) ? (
                <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
                  <Buttons.Ghost
                    onClick={() => {
                      handleEditEvent(cellData?.data);
                    }}
                  >
                    <Icons.EditTwo />
                  </Buttons.Ghost>
                </Tooltip>
              ) : null}
              {useCreateEditDeleteAccess(
                _.trimStart(router?.pathname, "/"),
                "Delete"
              ) && cellData?.data?.NumberOfRaces <= 0 ? (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_delete")}
                >
                  <Popconfirm
                    placement="bottom"
                    title={t("common:popup_confirm_alert_text")}
                    description={t("common:events_delete_confirm_text")}
                    onConfirm={() => deleteEventById(cellData?.data?.Id)}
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
          label: t("common:events_table_column_created_by"),
          value: "CreatedBy",
          visible: false,
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:events_table_column_created_date"),
          value: "CreatedDate",
          dataType: "date",
          visible: false,
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData?.data?.CreatedDate
                ? moment(cellData?.data?.CreatedDate).format("DD/MM/YYYY")
                : " - "}
            </TableBlackText>
          ),
        },
        {
          label: t("common:events_table_column_modified_by"),
          value: "ModifiedBy",
          visible: false,
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:events_table_column_modified_date"),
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
  );
}

export default EventsContent;
