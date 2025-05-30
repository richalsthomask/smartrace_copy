import React, { Fragment, useEffect, useState } from "react";
import { racesAdditionalColumns, racesColumns } from "../../../lib/columns";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  cancelRace,
  closeRace,
  deleteRace,
  getRaceByEvent,
  getRaceByRaceId,
  openRace,
  resetRaceDetail,
  showHideRace,
} from "../../../store/slices/eventsSlice";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Buttons from "../../Buttons";
import NotFound from "../../NotFound";
import { TableLoader } from "../../Loaders";
import Table from "../../../components/CustomTable";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import PopConfirmModal from "../../PopConfirmModal";
import Icons from "../../Icons";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText, TableYellowText } from "../../Titles";
import { Space } from "antd";

function RacesContent({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setIsRoundTabActive,
  setSelectedRace,
  setRaceViewMode,
  selectedEvent,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setIsRoundTabActive: any;
  setSelectedRace: any;
  setRaceViewMode: any;
  selectedEvent: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [recordToDelete, setRecordToDelete] = useState<any>(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [confirmOpenRaceModalVisible, setConfirmOpenRaceModalVisible] =
    useState(false);
  const [confirmCloseRaceModalVisible, setConfirmCloseRaceModalVisible] =
    useState(false);
  const [confirmShowHideRaceModalVisible, setConfirmShowHideRaceModalVisible] =
    useState(false);

  const handleRaceNameClick = (race: any) => {
    setIsRoundTabActive(true);
    setSelectedRace(race);
  };

  const handleEditRace = (race: any) => {
    dispatch(formModalTwoToggler(true));
    setRaceViewMode(false);
    dispatch(
      getRaceByRaceId({
        raceId: race?.Id,
      }) as any
    );
  };

  const handleViewRace = (race: any) => {
    dispatch(formModalTwoToggler(true));
    setRaceViewMode(true);
    dispatch(
      getRaceByRaceId({
        raceId: race?.Id,
      }) as any
    );
  };

  const handleCloseRace = async (race: any) => {
    setConfirmCloseRaceModalVisible(true);
    setRecordToDelete(race?.Id);
  };

  const handleConfirmCloseRace = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      closeRace({ Id: recordToDelete }) as any
    );
    if (closeRace.fulfilled.match(resultAction)) {
      setBtnLoading(false);
      setConfirmCloseRaceModalVisible(false);
      dispatch(
        createNotification({
          message: t("common:races_closed_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleOpenRace = async (race: any) => {
    setConfirmOpenRaceModalVisible(true);
    setRecordToDelete(race?.Id);
  };

  const handleConfirmOpenRace = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      openRace({ Id: recordToDelete }) as any
    );
    if (openRace.fulfilled.match(resultAction)) {
      setBtnLoading(false);
      setConfirmOpenRaceModalVisible(false);
      dispatch(
        createNotification({
          message: t("common:races_opened_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleShowHideRace = async (race: any) => {
    setConfirmShowHideRaceModalVisible(true);
    setRecordToDelete(race);
  };

  const handleCofirmShowHideRace = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(showHideRace(recordToDelete) as any);
    if (showHideRace.fulfilled.match(resultAction)) {
      setBtnLoading(false);
      setConfirmShowHideRaceModalVisible(false);
      dispatch(
        createNotification({
          message: recordToDelete?.IsHidden
            ? t("common:races_hide_successfully")
            : t("common:races_show_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleCancelRace = async (race: any) => {
    const resultAction = await dispatch(cancelRace({ Id: race?.Id }) as any);
    if (cancelRace.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:races_cancel_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleDeleteRace = async (race: any) => {
    const resultAction = await dispatch(deleteRace({ Id: race?.Id }) as any);
    if (deleteRace.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:races_delete_successfully"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    racesColumns(
      t,
      router?.locale,
      router?.pathname,
      handleRaceNameClick,
      handleEditRace,
      handleViewRace,
      handleCloseRace,
      handleOpenRace,
      handleShowHideRace,
      handleCancelRace,
      handleDeleteRace
    )
  );

  const { races, racesStatus, TotalRecords } = useSelector(
    (state: any) => state.events
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = races.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `RaceList_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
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
      getRaceByEvent({
        beginIndex: "",
        endIndex: "",
        eventId: selectedEvent?.Id,
      }) as any
    );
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
      <DevExpressTable
        data={races}
        additionalButtons={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Button
              onClick={() => {
                setRaceViewMode(false);
                dispatch(formModalTwoToggler(true));
                dispatch(resetRaceDetail());
              }}
            >
              {t("common:btn_text_new_race")}
            </Buttons.Button>
          ) : null
        }
        keyExpr="Id"
        loading={racesStatus === "loading"}
        emptyTableMessage={t("common:no_races")}
        tableTitle={t("common:races_card_title")}
        tableSubTitle={false}
        columns={[
          {
            label: t("common:races_table_column_Race"),
            value: router?.locale === "ar" ? "RaceNameA" : "RaceNameE",
            cellRender: (cellData: any) => (
              <Buttons.Ghost
                onClick={() => handleRaceNameClick(cellData?.data)}
              >
                <TableYellowText>
                  {cellData.text ||
                    cellData?.data?.RaceNameE ||
                    cellData?.data?.RaceNameA ||
                    "-"}
                </TableYellowText>
              </Buttons.Ghost>
            ),
          },
          {
            label: t("common:races_table_column_RaceExecutiondate"),
            value: "RaceExecutiondate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.RaceExecutiondate
                  ? moment(cellData?.data?.RaceExecutiondate).format(
                      "DD/MM/YYYY"
                    )
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_age"),
            value: "AgeName",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:races_table_column_Track"),
            value: router?.locale === "ar" ? "TrackNameA" : "TrackNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.TrackNameE ||
                  cellData?.data?.TrackNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_category"),
            value: "CategoryName",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:races_table_column_TimingName"),
            value: "TimingName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_Distance"),
            value: "Distance",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_Status"),
            value: "StatusName",
            alignment: "center",
            cellRender: (cellData: any) =>
              useCreateEditDeleteAccess(
                _.trimStart(router?.pathname, "/"),
                "Edit"
              ) ? (
                <Fragment>
                  {cellData?.data?.Status === 1 ? (
                    <Tooltip placement="top" title={cellData?.data?.StatusName}>
                      <Buttons.Ghost
                        onClick={() => handleOpenRace(cellData?.data)}
                      >
                        <Icons.StatusPaused />
                      </Buttons.Ghost>
                    </Tooltip>
                  ) : cellData?.data?.Status === 2 ? (
                    <Tooltip placement="top" title={cellData?.data?.StatusName}>
                      <Buttons.Ghost
                        onClick={() => handleCloseRace(cellData?.data)}
                      >
                        <Icons.SuccessFilled />
                      </Buttons.Ghost>
                    </Tooltip>
                  ) : cellData?.data?.Status === 3 ? (
                    <Tooltip placement="top" title={cellData?.data?.StatusName}>
                      <Buttons.Ghost
                        onClick={() => handleOpenRace(cellData?.data)}
                      >
                        <Icons.CloseFilled />
                      </Buttons.Ghost>
                    </Tooltip>
                  ) : cellData?.data?.Status === 4 ? (
                    <Tooltip placement="top" title={cellData?.data?.StatusName}>
                      <Buttons.Ghost
                        onClick={() => handleOpenRace(cellData?.data)}
                      >
                        <Icons.ExclamationSolid />
                      </Buttons.Ghost>
                    </Tooltip>
                  ) : (
                    <TableGreyText>
                      {cellData?.data?.StatusName || "-"}
                    </TableGreyText>
                  )}
                </Fragment>
              ) : null,
          },
          {
            label: t("common:races_table_column_RegStartDate"),
            value: "RegStartDate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.RegStartDate
                  ? moment(cellData?.data?.RegStartDate).format(
                      "DD/MM/YYYY hh:mm A"
                    )
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_RegEndDate"),
            value: "RegEndDate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.RegEndDate
                  ? moment(cellData?.data?.RegEndDate).format(
                      "DD/MM/YYYY hh:mm A"
                    )
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_MobRegStatus"),
            value: "MobileRegistrationStatusName",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.MobileRegistrationStatus === 1 ? (
                <Tooltip
                  placement="top"
                  title={cellData?.data?.MobileRegistrationStatusName}
                >
                  <Icons.StatusPaused />
                </Tooltip>
              ) : cellData?.data?.MobileRegistrationStatus === 2 ? (
                <Tooltip
                  placement="top"
                  title={cellData?.data?.MobileRegistrationStatusName}
                >
                  <Icons.SuccessFilled />
                </Tooltip>
              ) : (
                <Tooltip
                  placement="top"
                  title={cellData?.data?.MobileRegistrationStatusName}
                >
                  <Icons.CloseFilled />
                </Tooltip>
              ),
          },

          {
            label: t("common:races_table_column_IsHidden"),
            value: "IsHidden",
            dataType: "boolean",
            alignment: "center",
            allowFiltering: false,
            cellRender: (cellData: any) =>
              useCreateEditDeleteAccess(
                _.trimStart(router?.pathname, "/"),
                "Edit"
              ) ? (
                <Buttons.Ghost
                  onClick={() => handleShowHideRace(cellData?.data)}
                >
                  {cellData?.data?.IsHidden ? (
                    <Icons.SuccessFilled />
                  ) : (
                    <Icons.CloseFilled />
                  )}
                </Buttons.Ghost>
              ) : null,
          },
          {
            label: t("common:races_table_column_NumberOfWinners"),
            value: "NumberOfWinners",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_NumberOfRounds"),
            value: "NumberOfRounds",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_FineAmount"),
            value: "FineAmount",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: "",
            value: "action",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "View"
                ) &&
                (cellData?.data?.Status === 3 ||
                  cellData?.data?.Status === 4) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_view")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleViewRace(cellData?.data);
                      }}
                    >
                      <Icons.Eye />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                ) &&
                cellData?.data?.Status !== 3 &&
                cellData?.data?.Status !== 4 ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_edit")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleEditRace(cellData?.data);
                      }}
                    >
                      <Icons.EditTwo />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                ) &&
                (cellData?.data?.Status === 1 ||
                  cellData?.data?.Status === 2) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_cancel")}
                  >
                    <Popconfirm
                      placement="bottom"
                      title={t("common:popup_confirm_alert_text")}
                      description={t("common:races_cancel_confirm_text")}
                      onConfirm={() => handleCancelRace(cellData?.data)}
                      okText={t("common:popup_confirm_ok_text")}
                      cancelText={t("common:popup_confirm_cancel_text")}
                      loading={false}
                    >
                      <Icons.CloseCircle />
                    </Popconfirm>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Delete"
                ) && cellData?.data?.NumberOfRounds <= 0 ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_delete")}
                  >
                    <Popconfirm
                      placement="bottom"
                      title={t("common:popup_confirm_alert_text")}
                      description={t("common:races_delete_confirm_text")}
                      onConfirm={() => handleDeleteRace(cellData?.data)}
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
            label: t("common:events_table_column_MinimumRequiredRegistartion"),
            value: "MinimumRequiredRegistartion",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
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
      {/* <Card
        title={
          <CardTitle title={t("common:races_card_title")} subTitle={false} />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={racesAdditionalColumns(t, router?.locale)}
            additionalButtons={
              useCreateEditDeleteAccess(
                _.trimStart(router.pathname, "/"),
                "Create"
              ) ? (
                <Buttons.Button
                  onClick={() => {
                    setRaceViewMode(false);
                    dispatch(formModalTwoToggler(true));
                    dispatch(resetRaceDetail());
                  }}
                >
                  {t("common:btn_text_new_race")}
                </Buttons.Button>
              ) : null
            }
          />
        }
      >
        {racesStatus === "loading" ? (
          <TableLoader />
        ) : races?.length < 1 ? (
          <NotFound description={t("common:no_races")} />
        ) : (
          <Table
            columns={columns}
            dataSource={races}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <PopConfirmModal
        open={confirmOpenRaceModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmOpenRaceModalVisible}
        onClick={() => {
          handleConfirmOpenRace();
        }}
        message={t("common:races_first_open_confirm_text")}
      />
      <PopConfirmModal
        open={confirmCloseRaceModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmCloseRaceModalVisible}
        onClick={() => {
          handleConfirmCloseRace();
        }}
        message={t("common:races_close_confirm_text")}
      />
      <PopConfirmModal
        open={confirmShowHideRaceModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmShowHideRaceModalVisible}
        onClick={() => {
          handleCofirmShowHideRace();
        }}
        message={
          recordToDelete?.IsHidden
            ? t("common:races_hide_confirm_text")
            : t("common:races_show_confirm_text")
        }
      />
    </Fragment>
  );
}

export default RacesContent;
