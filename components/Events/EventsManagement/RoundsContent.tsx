import moment from "moment";
import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  cancelRound,
  closeRound,
  deleteRound,
  enableDisableVoteForRound,
  getCountOfPrizeForRound,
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
import {
  formModalThreeToggler,
  getLocalizedStringByCode,
} from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { Button, Space } from "antd";
import Popconfirm from "../../CustomPopconfirm";
import Modal from "../../CustomModal";
import PopConfirmModal from "../../PopConfirmModal";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { No, Yes } from "../../Statuses";
import Icons from "../../Icons";
import Tooltip from "../../CustomTooltip";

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

  const [popconfirmVisible, setPopconfirmVisible] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [confirmCloseModalVisible, setConfirmCloseModalVisible] =
    useState(false);
  const [confirmOpenModalVisible, setConfirmOpenModalVisible] = useState(false);
  const [confirmCancelModalVisible, setConfirmCancelModalVisible] =
    useState(false);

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
    setConfirmOpenModalVisible(true);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_MRN_CFM_REG_OPEN",
      }) as any
    );
    setRecordToDelete(round.IdLong);
  };

  const handleCloseRound = async (round: any) => {
    setConfirmCloseModalVisible(true);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_MRN_CFM_REG_CLOSE",
      }) as any
    );
    setRecordToDelete(round.IdLong);
  };

  const handleConfirmOpenRound = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      openRound({ Id: recordToDelete }) as any
    );
    if (openRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_opened_successfully"),
          type: "success",
        })
      );
      setBtnLoading(false);
      setConfirmOpenModalVisible(false);
      setRecordToDelete(null);
    }
  };

  const handleConfirmCloseRound = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      closeRound({ Id: recordToDelete }) as any
    );
    if (closeRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_closed_successfully"),
          type: "success",
        })
      );
      setBtnLoading(false);
      setConfirmCloseModalVisible(false);
      setRecordToDelete(null);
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
    setRecordToDelete(round?.IdLong);
    setConfirmCancelModalVisible(true);
  };

  const handleConfirmCancelRound = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      cancelRound({ Id: recordToDelete }) as any
    );
    if (cancelRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_cancel_successfully"),
          type: "success",
        })
      );
      setBtnLoading(false);
      setConfirmCancelModalVisible(false);
    }
  };

  const handleDeleteRound = async (round: any) => {
    const countResult = await dispatch(
      getCountOfPrizeForRound({ roundId: round.IdLong }) as any
    );
    const countValue = countResult.payload.data;
    const messageCode =
      countValue > 0
        ? "SMR_RCS_MRN_CFM_DEL_RND_WTH_PRZ"
        : "SMR_RCS_MRN_CFM_DEL_RND";
    setPopconfirmVisible(true);
    await dispatch(
      getLocalizedStringByCode({ resourceCode: messageCode }) as any
    );
    setRecordToDelete(round.IdLong);
  };

  const handleConfirmDelete = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      deleteRound({ Id: recordToDelete }) as any
    );
    if (deleteRound.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_delete_successfully"),
          type: "success",
        })
      );
      setPopconfirmVisible(false);
      setRecordToDelete(null);
      setBtnLoading(false);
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
      router?.pathname,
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
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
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
        beginIndex: "",
        endIndex: "",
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
    <>
      <DevExpressTable
        data={rounds?.map((val: { [x: string]: any; IsActive: boolean }) => ({
          ...val,
          IsSelfTrainedLabel: val.IsSelfTrained
            ? t("statuses_text_yes")
            : t("statuses_text_no"),
          IsLocalCamelLabel: val.IsLocalCamel
            ? t("statuses_text_yes")
            : t("statuses_text_no"),
          TrophyQualificationRequiredLabel: val.TrophyQualificationRequired
            ? t("statuses_text_yes")
            : t("statuses_text_no"),
          PublicOnlyLabel: val.PublicOnly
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
                dispatch(resetRoundDetail());
                setRoundViewMode(false);
                dispatch(formModalThreeToggler(true));
              }}
            >
              {t("common:btn_text_new_round")}
            </Buttons.Button>
          ) : null
        }
        keyExpr="Id"
        loading={roundsStatus === "loading"}
        emptyTableMessage={t("common:no_races")}
        tableTitle={t("common:rounds_card_title")}
        tableSubTitle={false}
        columns={[
          {
            label: t("common:rounds_table_column_Round"),
            value: router?.locale === "ar" ? "RoundNameA" : "RoundNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RoundNameE ||
                  cellData?.data?.RoundNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:rounds_table_column_SerailNumber"),
            value: "SerailNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:rounds_table_column_CategoryName"),
            value: "CategoryName",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || "-"}</TableGreyText>
            ),
          },
          {
            label: t("common:rounds_table_column_GenderName"),
            value: "GenderName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:rounds_table_column_IsSelfTrained"),
            value: "IsSelfTrainedLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsSelfTrained ? <Yes /> : <No />,
          },
          {
            label: t("common:rounds_table_column_IsLocalCamel"),
            value: "IsLocalCamelLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsLocalCamel ? <Yes /> : <No />,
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
                        onClick={() => handleOpenRound(cellData?.data)}
                      >
                        <Icons.StatusPaused />
                      </Buttons.Ghost>
                    </Tooltip>
                  ) : cellData?.data?.Status === 2 ? (
                    <Tooltip placement="top" title={cellData?.data?.StatusName}>
                      <Buttons.Ghost
                        onClick={() => handleCloseRound(cellData?.data)}
                      >
                        <Icons.SuccessFilled />
                      </Buttons.Ghost>
                    </Tooltip>
                  ) : cellData?.data?.Status === 3 ? (
                    <Tooltip placement="top" title={cellData?.data?.StatusName}>
                      <Buttons.Ghost
                        onClick={() => handleOpenRound(cellData?.data)}
                      >
                        <Icons.CloseFilled />
                      </Buttons.Ghost>
                    </Tooltip>
                  ) : cellData?.data?.Status === 4 ? (
                    <Tooltip placement="top" title={cellData?.data?.StatusName}>
                      <Buttons.Ghost
                        onClick={() => handleOpenRound(cellData?.data)}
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
                  onClick={() => handleShowHideRound(cellData?.data)}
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
            label: t("common:rounds_table_column_IsVoteAllowed"),
            value: "IsVoteAllowed",
            dataType: "boolean",
            alignment: "center",
            allowFiltering: false,
            cellRender: (cellData: any) =>
              useCreateEditDeleteAccess(
                _.trimStart(router?.pathname, "/"),
                "Edit"
              ) ? (
                <Buttons.Ghost
                  onClick={() =>
                    handleEnableDisableVoteForRound(cellData?.data)
                  }
                >
                  {cellData?.data?.IsVoteAllowed ? (
                    <Icons.SuccessFilled />
                  ) : (
                    <Icons.CloseFilled />
                  )}
                </Buttons.Ghost>
              ) : null,
          },
          {
            label: t("common:rounds_table_column_TrophyQualificationRequired"),
            value: "TrophyQualificationRequiredLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.TrophyQualificationRequired ? <Yes /> : <No />,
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
                (cellData?.data.Status === 3 || cellData?.data.Status === 4) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_view")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleViewRound(cellData?.data);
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
                cellData?.data.Status !== 3 &&
                cellData?.data.Status !== 4 ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_edit")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleEditRound(cellData?.data);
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
                (cellData?.data.Status === 1 || cellData?.data.Status === 2) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_cancel")}
                  >
                    <Buttons.Ghost
                      onClick={() => handleCancelRound(cellData?.data)}
                    >
                      <Icons.CloseCircle />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Delete"
                ) && cellData?.data?.TotalNumberOfRegistration <= 0 ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_delete")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleDeleteRound(cellData?.data);
                      }}
                    >
                      <Icons.Trash />
                    </Buttons.Ghost>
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
            label: t("common:rounds_table_column_PublicOnly"),
            value: "PublicOnlyLabel",
            alignment: "center",
            visible: false,
            cellRender: (cellData: any) =>
              cellData?.data?.PublicOnly ? <Yes /> : <No />,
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
          <CardTitle title={t("common:rounds_card_title")} subTitle={false} />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={roundsAdditionalColumns(t, router?.locale)}
            additionalButtons={
              useCreateEditDeleteAccess(
                _.trimStart(router.pathname, "/"),
                "Create"
              ) ? (
                <Buttons.Button
                  onClick={() => {
                    dispatch(resetRoundDetail());
                    setRoundViewMode(false);
                    dispatch(formModalThreeToggler(true));
                  }}
                >
                  {t("common:btn_text_new_round")}
                </Buttons.Button>
              ) : null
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
      </Card> */}
      <PopConfirmModal
        open={popconfirmVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setPopconfirmVisible}
        onClick={() => {
          handleConfirmDelete();
        }}
        message={
          localizedStringByCode || t("common:common_delete_confirm_text")
        }
      />
      <PopConfirmModal
        open={confirmOpenModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmOpenModalVisible}
        onClick={() => {
          handleConfirmOpenRound();
        }}
        message={localizedStringByCode || t("common:rounds_open_confirm_text")}
      />
      <PopConfirmModal
        open={confirmCloseModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmCloseModalVisible}
        onClick={() => {
          handleConfirmCloseRound();
        }}
        message={localizedStringByCode || t("common:rounds_close_confirm_text")}
      />
      <PopConfirmModal
        open={confirmCancelModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmCancelModalVisible}
        onClick={() => {
          handleConfirmCancelRound();
        }}
        message={t("common:rounds_cancel_confirm_text")}
      />
    </>
  );
}

export default RoundsContent;
