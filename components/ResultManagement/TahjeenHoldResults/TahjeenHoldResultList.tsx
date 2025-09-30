import React, { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";
import { useRouter } from "next/router";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import {
  tahjeenHoldResultResultAdditionalColumns,
  tahjeenHoldResultResultColumns,
} from "../../../lib/columns";
import {
  claimTahjeenHoldResult,
  validateTahjeenHoldResult,
} from "../../../store/slices/tahjeenHoldResultSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { formModalToggler } from "../../../store/slices/commonSlice";
import CancelTahjeenHoldResultFormModal from "./CancelTahjeenHoldResultFormModal";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { No, Yes } from "../../Statuses";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import { Space } from "antd";
import Icons from "../../Icons";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import Buttons from "../../Buttons";

function TahjeenHoldResultList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  fetchData,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  fetchData: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  const [cancelTahjeenHoldResult, setCancelTahjeenHoldResult] =
    useState<any>(null);

  const { fetchingStatus, tahjeenHoldResultList, TotalRecords } = useSelector(
    (state: any) => state.tahjeenHoldResult
  );

  const handleClaimTahjeenHoldResult = async (id: any) => {
    const resultAction = await dispatch(
      claimTahjeenHoldResult({ RaceResultId: id }) as any
    );
    if (claimTahjeenHoldResult.fulfilled.match(resultAction)) {
      fetchData();
      dispatch(
        createNotification({
          message: t("common:tahjeen_hold_result_claim_success"),
          type: "success",
        })
      );
    }
  };
  const handleValidateTahjeenHoldResult = async (id: any) => {
    const resultAction = await dispatch(
      validateTahjeenHoldResult({ RaceResultId: id }) as any
    );
    if (validateTahjeenHoldResult.fulfilled.match(resultAction)) {
      fetchData();
      dispatch(
        createNotification({
          message: t("common:tahjeen_hold_result_validate_success"),
          type: "success",
        })
      );
    }
  };

  const handleCancelTahjeenHoldResult = (id: any) => {
    setCancelTahjeenHoldResult(id);
    dispatch(formModalToggler(true));
  };

  const [columns, setColumns] = useState(
    tahjeenHoldResultResultColumns(
      t,
      router?.locale,
      router?.pathname,
      handleClaimTahjeenHoldResult,
      handleValidateTahjeenHoldResult,
      handleCancelTahjeenHoldResult
    )
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = tahjeenHoldResultList.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          const title = _.capitalize(column.title);
          acc[title] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(filteredData, `TahjeenHoldResultList_${date}`, `Sheet`);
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
      <DevExpressTable
        data={tahjeenHoldResultList?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            AgeCheckPendingLabel: val.RaceResult?.RegistartionDetails?.Camel
              ?.AgeCheckPending
              ? t("common:statuses_text_yes")
              : t("common:statuses_text_no"),
            BreedCheckPendingLabel: val.RaceResult?.RegistartionDetails?.Camel
              ?.BreedCheckPending
              ? t("common:statuses_text_yes")
              : t("common:statuses_text_no"),
          })
        )}
        keyExpr="RaceResultId"
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_tahjeen_hold_results")}
        tableTitle={t("common:tahjeen_hold_results_card_title")}
        tableSubTitle={false}
        columns={[
          {
            label: t("common:age_breed_check_table_column_Event"),
            value:
              router?.locale === "ar"
                ? "RaceResult.RegistartionDetails.Event.EventsNameA"
                : "RaceResult.RegistartionDetails.Event.EventsNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Event
                    ?.EventsNameE ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Event
                    ?.EventsNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_Races"),
            value:
              router?.locale === "ar"
                ? "RaceResult.RegistartionDetails.Races.RaceNameA"
                : "RaceResult.RegistartionDetails.Races.RaceNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Races
                    ?.RaceNameE ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Races
                    ?.RaceNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_Round"),
            value:
              router?.locale === "ar"
                ? "RaceResult.RegistartionDetails.Round.RoundNameA"
                : "RaceResult.RegistartionDetails.Round.RoundNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Round
                    ?.RoundNameE ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Round
                    ?.RoundNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_CamelCategoryName"),
            value: "RaceResult.RegistartionDetails.Camel.CamelCategoryName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:race_results_table_column_FinalRank"),
            value: "RaceResult.FinalRank",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_camel_name"),
            value:
              router?.locale === "ar"
                ? "RaceResult.RegistartionDetails.Camel.CamelNameA"
                : "RaceResult.RegistartionDetails.Camel.CamelNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Camel
                    ?.CamelNameE ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Camel
                    ?.CamelNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_microchip_number"),
            value: "RaceResult.RegistartionDetails.Camel.MicrochipNumber",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || "-"}</TableGreyText>
            ),
          },
          {
            label: t("common:self_training__table_column_ParticipantNumber"),
            value:
              "RaceResult.RegistartionDetails.Participants.DisplayParticipantNumber",
          },
          {
            label: t("common:self_training__table_column_ParticipantName"),
            value:
              router?.locale === "ar"
                ? "RaceResult.RegistartionDetails.Participants.ParticipantNameA"
                : "RaceResult.RegistartionDetails.Participants.ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Participants
                    ?.ParticipantNameE ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Participants
                    ?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:tahjeen_hold_result_table_column_PrizeAmount"),
            value: "PrizeDetail.CashAmount",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:tahjeen_hold_result_table_column_SettlementAmount"
            ),
            value: "PrizeDetail.SettlementAmount",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:tahjeen_hold_result_table_column_ClaimSettlementAmount"
            ),
            value: "ClaimSettlementAmount",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:tahjeen_hold_result_table_column_PayableAmount"),
            value: "PrizeDetail.PayableAmount",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:re_rank_table_column_AgeCheckPending"),
            value: "AgeCheckPendingLabel",
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.RaceResult?.RegistartionDetails?.Camel
                  ?.AgeCheckPending ? (
                  <Yes />
                ) : (
                  <No />
                )}
              </TableBlackText>
            ),
          },
          {
            label: t("common:re_rank_table_column_BreedCheckPending"),
            value: "BreedCheckPendingLabel",
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.RaceResult?.RegistartionDetails?.Camel
                  ?.BreedCheckPending ? (
                  <Yes />
                ) : (
                  <No />
                )}
              </TableBlackText>
            ),
          },
          {
            label: "",
            value: "action",
            alignment: "center",
            allowFiltering: false,
            cellRender: (cellData: any) => {
              return (
                <Space size={"middle"}>
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_claim")}
                  >
                    <Popconfirm
                      placement="bottom"
                      title={t("common:popup_confirm_alert_text")}
                      description={t(
                        "common:tahjeen_hold_result_claim_confirm_text"
                      )}
                      onConfirm={() => {
                        handleClaimTahjeenHoldResult(
                          cellData?.data?.RaceResult?.Id
                        );
                      }}
                      okText={t("common:popup_confirm_ok_text")}
                      cancelText={t("common:popup_confirm_cancel_text")}
                      loading={false}
                    >
                      <Icons.Claim />
                    </Popconfirm>
                  </Tooltip>
                  {useCreateEditDeleteAccess(
                    _.trimStart(router?.pathname, "/"),
                    "Edit"
                  ) &&
                  cellData?.data?.RaceResult?.ClaimStatus == 0 &&
                  cellData?.data?.RaceResult?.Status == 5 ? (
                    <Tooltip
                      placement="top"
                      title={t("common:table_tooltip_validate")}
                    >
                      <Popconfirm
                        placement="bottom"
                        title={t("common:popup_confirm_alert_text")}
                        description={t(
                          "common:tahjeen_hold_result_validate_confirm_text"
                        )}
                        onConfirm={() => {
                          handleValidateTahjeenHoldResult(
                            cellData?.data?.RaceResult?.Id
                          );
                        }}
                        okText={t("common:popup_confirm_ok_text")}
                        cancelText={t("common:popup_confirm_cancel_text")}
                        loading={false}
                      >
                        <Icons.Validate />
                      </Popconfirm>
                    </Tooltip>
                  ) : null}
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_cancel")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleCancelTahjeenHoldResult(
                          cellData?.data?.RaceResult?.Id
                        );
                      }}
                    >
                      <Icons.Cancel />
                    </Buttons.Ghost>
                  </Tooltip>
                </Space>
              );
            },
          },
          {
            label: t("common:tahjeen_hold_result_table_column_AccountCode"),
            value: "RaceResult.RegistartionDetails.Event.AccountCode",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:tahjeen_hold_result_table_column_AgeCheckContact"),
            value: "RaceResult.RegistartionDetails.Camel.AgeCheckContact",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:tahjeen_hold_result_table_column_BreedCheckContact"
            ),
            value: "RaceResult.RegistartionDetails.Camel.BreedCheckContact",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:tahjeen_hold_results_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={tahjeenHoldResultResultAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : tahjeenHoldResultList?.length < 1 ? (
          <NotFound description={t("common:no_tahjeen_hold_results")} />
        ) : (
          <Table
            columns={columns}
            dataSource={tahjeenHoldResultList}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { RaceResult: any; PrizeDetail: any }) =>
              row.RaceResult ? row.RaceResult?.Id : row.PrizeDetail.Id
            }
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <CancelTahjeenHoldResultFormModal
        cancelTahjeenHoldResult={cancelTahjeenHoldResult}
        fetchData={fetchData}
      />
    </Fragment>
  );
}

export default TahjeenHoldResultList;
