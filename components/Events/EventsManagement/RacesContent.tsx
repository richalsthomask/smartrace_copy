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
        beginIndex: beginIndex,
        endIndex: endIndex,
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
      <Card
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
                  }}>
                  {t("common:btn_text_new_race")}
                </Buttons.Button>
              ) : null
            }
          />
        }>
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
      </Card>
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
