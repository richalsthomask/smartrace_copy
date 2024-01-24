import moment from "moment";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  cancelRound,
  closeRound,
  deleteRound,
  enableDisableVoteForRound,
  getRoundByRace,
  getRoundByRoundId,
  openRound,
  resetRoundDetail,
  showHideRound,
} from "../../../store/slices/eventsSlice";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Buttons from "../../Buttons";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import { roundsAdditionalColumns, roundsColumns } from "../../../lib/columns";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import _ from "lodash";

function RoundsContent({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setRoundViewMode,
  selectedRace,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setRoundViewMode: any;
  selectedRace: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleEditRound = (round: any) => {
    dispatch(formModalThreeToggler(true));
    setRoundViewMode(false);
    dispatch(
      getRoundByRoundId({
        roundId: round?.IdLong,
      }) as any
    );
  };

  const handleOpenRound = async (round: any) => {
    const resultAction = await dispatch(
      openRound({ Id: round?.IdLong }) as any
    );
    if (openRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_opened_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleCloseRound = async (round: any) => {
    const resultAction = await dispatch(
      closeRound({ Id: round?.IdLong }) as any
    );
    if (closeRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_closed_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleShowHideRound = async (round: any) => {
    const resultAction = await dispatch(showHideRound(round) as any);
    if (showHideRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: round?.IsHidden
            ? t("common:rounds_hide_successfully")
            : t("common:rounds_show_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleCancelRound = async (round: any) => {
    const resultAction = await dispatch(
      cancelRound({ Id: round?.IdLong }) as any
    );
    if (cancelRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_cancel_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleDeleteRound = async (round: any) => {
    const resultAction = await dispatch(
      deleteRound({ Id: round?.IdLong }) as any
    );
    if (deleteRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_delete_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleEnableDisableVoteForRound = async (round: any) => {
    const resultAction = await dispatch(
      enableDisableVoteForRound(round) as any
    );
    if (enableDisableVoteForRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: round?.IsVoteAllowed
            ? t("common:rounds_vote_disable_successfully")
            : t("common:rounds_vote_enable_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleViewRound = (round: any) => {
    dispatch(formModalThreeToggler(true));
    setRoundViewMode(true);
    dispatch(
      getRoundByRoundId({
        roundId: round?.IdLong,
      }) as any
    );
  };

  const [columns, setColumns] = useState(
    roundsColumns(
      t,
      router?.locale,
      handleEditRound,
      handleOpenRound,
      handleCloseRound,
      handleShowHideRound,
      handleCancelRound,
      handleDeleteRound,
      handleEnableDisableVoteForRound,
      handleViewRound
    )
  );

  const { rounds, roundsStatus, TotalRecords } = useSelector(
    (state: any) => state.events
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = rounds.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `RoundList_${date}`, `Sheet`);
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
      getRoundByRace({
        beginIndex: beginIndex,
        endIndex: endIndex,
        raceId: selectedRace?.Id,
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
    <Card
      title={
        <CardTitle title={t("common:rounds_card_title")} subTitle={false} />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={roundsAdditionalColumns(t, router?.locale)}
          additionalButtons={
            <Buttons.Button
              onClick={() => {
                dispatch(resetRoundDetail());
                setRoundViewMode(false);
                dispatch(formModalThreeToggler(true));
              }}
            >
              {t("common:btn_text_new_round")}
            </Buttons.Button>
          }
        />
      }
    >
      {roundsStatus === "loading" ? (
        <TableLoader />
      ) : rounds?.length < 1 ? (
        <NotFound description={t("common:no_rounds")} />
      ) : (
        <Table
          columns={columns}
          dataSource={rounds}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { IdLong: any }) => row.IdLong}
          pagination={paginationConfig}
        />
      )}
    </Card>
  );
}

export default RoundsContent;
