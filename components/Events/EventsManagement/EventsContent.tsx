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
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  return (
    <Card
      title={
        <CardTitle title={t("common:events_card_title")} subTitle={false} />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={eventsAdditionalColumns(t, router?.locale)}
          additionalButtons={
            useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Create"
            ) ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(resetEventDetail());
                  dispatch(formModalToggler(true));
                }}>
                {t("common:btn_text_new_event")}
              </Buttons.Button>
            ) : null
          }
        />
      }>
      {eventsStatus === "loading" ? (
        <TableLoader />
      ) : events?.length < 1 ? (
        <NotFound description={t("common:no_events")} />
      ) : (
        <Table
          columns={columns}
          dataSource={events}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={paginationConfig}
        />
      )}
    </Card>
  );
}

export default EventsContent;
