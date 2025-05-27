import React, { Fragment, useEffect, useState } from "react";
import { TableLoader } from "../../Loaders";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  deleteResult,
  getResultList,
} from "../../../store/slices/raceResultSlice";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import NotFound from "../../NotFound";
import ExtraContent from "../../Camel/ExtraContent";
import CardTitle from "../../CustomCard/CardTitle";
import {
  raceResultAdditionalColumns,
  raceResultColumns,
} from "../../../lib/columns";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  formModalToggler,
  formModalTwoToggler,
  getLocalizedStringByCode,
} from "../../../store/slices/commonSlice";
import _ from "lodash";
import Buttons from "../../Buttons";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import PopConfirmModal from "../../PopConfirmModal";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import Icons from "../../Icons";
import Tooltip from "../../CustomTooltip";

function RaceResultList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setSelectedRaceResult,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setSelectedRaceResult: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [confirmDeleteRaceModalVisible, setConfirmDeleteRaceModalVisible] =
    useState(false);

  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const handleDeleteRaceResult = async (result: any) => {
    setRecordToDelete(result?.Id);
    setConfirmDeleteRaceModalVisible(true);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_RES_CFM_CANCEL_RANK",
      }) as any
    );
  };

  const handleConfirmDeleteRaceResult = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      deleteResult({ Id: recordToDelete }) as any
    );
    if (deleteResult.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:races_result_delete_successfully"),
          type: "success",
        })
      );
    }
    setBtnLoading(false);
  };

  const handleUpdateResult = async (result: any) => {
    setSelectedRaceResult(result);
    dispatch(formModalToggler(true));
  };

  const [columns, setColumns] = useState(
    raceResultColumns(
      t,
      router?.locale,
      router?.pathname,
      handleDeleteRaceResult,
      handleUpdateResult
    )
  );

  const { raceResults, raceResultsStatus, TotalRecords, filters } = useSelector(
    (state: any) => state.raceResult
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = raceResults.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `RaceResultList_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  useEffect(() => {
    if (!_.isEmpty(filters)) {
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
      getResultList({
        beginIndex: "",
        endIndex: "",
        ...filters,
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
        data={raceResults?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            IsDeletedLabel: val.IsDeleted
              ? t("common:statuses_text_deleted")
              : t("common:statuses_text_available"),
          })
        )}
        loading={raceResultsStatus === "loading"}
        emptyTableMessage={t("common:no_race_results")}
        tableTitle={t("common:race_results_card_title")}
        tableSubTitle={false}
        additionalButtons={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) &&
          _.filter(
            raceResults,
            (entry) =>
              _.get(entry, "RegistartionDetails.Round.RaceResultStatus") === 1
          ).length > 0 ? (
            <Buttons.Button
              onClick={() => {
                dispatch(formModalTwoToggler(true));
              }}
            >
              {t("common:btn_text_swap_registration")}
            </Buttons.Button>
          ) : (
            false
          )
        }
        columns={[
          {
            label: t("common:age_breed_check_table_column_NeckNumber"),
            value: "RegistartionDetails.NeckNumber",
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
                ? "RegistartionDetails.Camel.CamelNameA"
                : "RegistartionDetails.Camel.CamelNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RegistartionDetails?.Camel?.CamelNameE ||
                  cellData?.data?.RegistartionDetails?.Camel?.CamelNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_microchip_number"),
            value: "RegistartionDetails.Camel.MicrochipNumber",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:self_training__table_column_ParticipantNumber"),
            value: "RegistartionDetails.Participants.DisplayParticipantNumber",
          },
          {
            label: t("common:self_training__table_column_ParticipantName"),
            value:
              router?.locale === "ar"
                ? "RegistartionDetails.Participants.ParticipantNameA"
                : "RegistartionDetails.Participants.ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RegistartionDetails?.Participants
                    ?.ParticipantNameE ||
                  cellData?.data?.RegistartionDetails?.Participants
                    ?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:age_breed_check_table_column_CountryOfregistrationName"
            ),
            value: "RegistartionDetails.Participants.CountryOfregistrationName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:race_results_table_column_DurationString"),
            value: "DurationString",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:race_results_table_column_Rank"),
            value: "InitialRank",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:race_results_table_column_LabTest"),
            value: "TestResultString",
            cellRender: (cellData: any) =>
              cellData?.data?.TestResult == 1 ? (
                <Tooltip placement="top" title={cellData.text}>
                  <Icons.StatusPaused />
                </Tooltip>
              ) : cellData?.data?.TestResult == 2 ? (
                <Tooltip placement="top" title={cellData.text}>
                  <Icons.SuccessFilled />
                </Tooltip>
              ) : cellData?.data?.TestResult == 3 ? (
                <Tooltip placement="top" title={cellData.text}>
                  <Icons.CloseFilled />
                </Tooltip>
              ) : null,
          },
          {
            label: t("common:age_breed_check_table_column_StatusString"),
            value: "StatusString",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {(cellData?.data?.Status != 0 &&
                  cellData?.data?.StatusString) ||
                  " - "}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:dashboard_card_renewal_requests_table_column_action"
            ),
            value: "action",
            allowFiltering: false,
            alignment: "center",
            cellRender: (cellData: any) => {
              if (
                useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                )
              ) {
                if (
                  (cellData?.data?.RegistartionDetails?.Record
                    ?.RaceResultStatus == 0 ||
                    cellData?.data?.RegistartionDetails?.Record
                      ?.RaceResultStatus == 1) &&
                  !cellData?.data?.IsFinanceVerfied
                ) {
                  return (
                    <Tooltip
                      placement="top"
                      title={t("common:table_tooltip_edit")}
                    >
                      <Buttons.Ghost
                        onClick={() => {
                          handleUpdateResult(cellData?.data);
                        }}
                      >
                        <Icons.EditTwo />
                      </Buttons.Ghost>
                    </Tooltip>
                  );
                }
              }
              if (
                useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Delete"
                )
              ) {
                if (
                  (cellData?.data?.RegistartionDetails?.Round
                    ?.RaceResultStatus == 0 ||
                    cellData?.data?.RegistartionDetails?.Round
                      ?.RaceResultStatus == 1) &&
                  !cellData?.data?.IsFinanceVerfied
                ) {
                  if (
                    !_.isNull(cellData?.data?.InitialRank) &&
                    cellData?.data?.TestResult == 0
                  ) {
                    return (
                      <Tooltip
                        placement="top"
                        title={t("common:table_tooltip_delete")}
                      >
                        <Buttons.Ghost
                          onClick={() => handleDeleteRaceResult(cellData?.data)}
                        >
                          <Icons.Trash />
                        </Buttons.Ghost>
                      </Tooltip>
                    );
                  }
                }
              }
            },
          },
          {
            label: t("common:search_camels_table_column_age"),
            value: "RegistartionDetails.Camel.AgeName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || "-"}</TableGreyText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_CamelCategoryName"),
            value: "RegistartionDetails.Camel.CamelCategoryName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_gender"),
            value: "RegistartionDetails.Camel.GenderName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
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
            label: t("common:search_camels_table_column_created_date"),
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
          {
            label: t("common:trophy_qualification_table_column_Event"),
            value:
              router?.locale === "ar"
                ? "RegistartionDetails.Event.EventsNameA"
                : "RegistartionDetails.Event.EventsNameE",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RegistartionDetails?.Event?.EventsNameE ||
                  cellData?.data?.RegistartionDetails?.Event?.EventsNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:age_breed_check_table_column_DisplayRaceExecutionDate"
            ),
            value: "RegistartionDetails.Races.DisplayRaceExecutionDate",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:race_results_table_column_FinalRank"),
            value: "FinalRank",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:race_results_table_column_FinanceVerfiedBy"),
            value: "FinanceVerfiedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:race_results_table_column_FinanceVerfiedDate"),
            value: "FinanceVerfiedDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.FinanceVerfiedDate
                  ? moment(cellData?.data?.FinanceVerfiedDate).format(
                      "DD/MM/YYYY"
                    )
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_Race"),
            value:
              router?.locale === "ar"
                ? "RegistartionDetails.Races.RaceNameA"
                : "RegistartionDetails.Races.RaceNameE",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RegistartionDetails?.Races?.RaceNameE ||
                  cellData?.data?.RegistartionDetails?.Races?.RaceNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
        ]}
      />
      {/* <Card
          title={
            <CardTitle
              title={t("common:race_results_card_title")}
              subTitle={false}
            />
          }
          extra={
            <ExtraContent
              columns={columns}
              setColumns={setColumns}
              handleExportClick={handleExportClick}
              additionalColumns={raceResultAdditionalColumns(t, router?.locale)}
              additionalButtons={
                useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Create"
                ) &&
                _.filter(
                  raceResults,
                  (entry) =>
                    _.get(entry, "RegistartionDetails.Round.RaceResultStatus") ===
                    1
                ).length > 0 ? (
                  <Buttons.Button
                    onClick={() => {
                      dispatch(formModalTwoToggler(true));
                    }}
                  >
                    {t("common:btn_text_swap_registration")}
                  </Buttons.Button>
                ) : (
                  false
                )
              }
            />
          }
        >
          {raceResultsStatus === "loading" ? (
            <TableLoader />
          ) : raceResults?.length < 1 ? (
            <NotFound description={t("common:no_race_results")} />
          ) : (
            <Table
              columns={columns}
              dataSource={raceResults}
              scroll={{ x: 1000 }}
              currentPage={currentPage}
              onChange={handleTableChange}
              rowKey={(row: { RegistrationId: any; RegistartionDetails: any }) =>
                row.RegistrationId
                  ? row.RegistrationId
                  : row.RegistartionDetails.Id
              }
              pagination={paginationConfig}
            />
          )}
        </Card> */}
      <PopConfirmModal
        open={confirmDeleteRaceModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmDeleteRaceModalVisible}
        onClick={() => {
          handleConfirmDeleteRaceResult();
        }}
        message={
          localizedStringByCode || t("common:race_result_delete_confirm_text")
        }
      />
    </Fragment>
  );
}

export default RaceResultList;
