import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { reRankAdditionalColumns, reRankColumns } from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  getResultListForRerank,
  revertReRank,
} from "../../../store/slices/reRankingSlice";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import {
  formModalToggler,
  formModalTwoToggler,
  getLocalizedStringByCode,
} from "../../../store/slices/commonSlice";
import Buttons from "../../Buttons";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import PopConfirmModal from "../../PopConfirmModal";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { No, Yes } from "../../Statuses";
import Icons from "../../Icons";
import { Space } from "antd";
import Tooltip from "../../CustomTooltip";

function ReRankList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setSelectedReRankResult,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setSelectedReRankResult: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [confirmReRankRevertModalVisible, setConfirmReRankRevertModalVisible] =
    useState(false);

  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const handelReRank = async (result: any) => {
    setSelectedReRankResult(result);
    dispatch(formModalToggler(true));
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_RNK_CFM__RERANK",
      }) as any
    );
  };

  const handleBulkReRank = async () => {
    dispatch(formModalTwoToggler(true));
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_RNK_CFM_BULK_RERANK",
      }) as any
    );
  };

  const handelReRankRevert = async (result: any) => {
    setConfirmReRankRevertModalVisible(true);
    setRecordToDelete(result?.Id);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_RNK_CFM_REVERT_RERANK",
      }) as any
    );
  };

  const handelConfirmReRankRevert = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      revertReRank({ Id: recordToDelete }) as any
    );
    if (revertReRank.fulfilled.match(resultAction)) {
      setConfirmReRankRevertModalVisible(false);
      dispatch(
        createNotification({
          message: t("common:re_rank_revert_success"),
          type: "success",
        })
      );
    }
    setBtnLoading(false);
  };

  const [columns, setColumns] = useState(
    reRankColumns(
      t,
      router?.locale,
      router?.pathname,
      handelReRank,
      handelReRankRevert
    )
  );

  const {
    resultListForReRank,
    resultListForReRankStatus,
    TotalRecords,
    filters,
    reRankProcessStatus,
  } = useSelector((state: any) => state.reRank);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = resultListForReRank.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `ReRankRaceResultList_${date}`, `Sheet`);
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
      getResultListForRerank({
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

  const rowClassName = (record: any) => {
    if (record?.BloodTestResult === 3 || record?.UrineTestResult === 3) {
      return "blood-urine-test-result-pending";
    }
  };

  return (
    <Fragment>
      <DevExpressTable
        data={resultListForReRank?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,

            AgeCheckPendingLabel: val.RegistartionDetails?.Camel
              ?.AgeCheckPending
              ? t("common:statuses_text_yes")
              : t("common:statuses_text_no"),
            BreedCheckPendingLabel: val.RegistartionDetails?.Camel
              ?.BreedCheckPending
              ? t("common:statuses_text_yes")
              : t("common:statuses_text_no"),
            TestResultLabel:
              val.TestResult == 1
                ? t("common:table_tooltip_pending")
                : val.TestResult == 2
                ? t("common:table_tooltip_passed")
                : val.TestResult == 3
                ? t("common:table_tooltip_failed")
                : "",
          })
        )}
        loading={resultListForReRankStatus === "loading"}
        emptyTableMessage={t("common:no_re_rank")}
        tableTitle={t("common:re_ranking_card_title")}
        tableSubTitle={false}
        additionalButtons={
          useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Edit"
          ) &&
          resultListForReRank?.length > 0 &&
          !reRankProcessStatus?.IsRunning ? (
            <Buttons.Button
              onClick={() => {
                handleBulkReRank();
              }}
            >
              {t("common:button_text_bulk_re_rank")}
            </Buttons.Button>
          ) : null
        }
        columns={[
          {
            label: t("common:age_breed_check_table_column_Races"),
            value:
              router?.locale === "ar"
                ? "RegistartionDetails.Races.RaceNameA"
                : "RegistartionDetails.Races.RaceNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RegistartionDetails?.Races?.RaceNameE ||
                  cellData?.data?.RegistartionDetails?.Races?.RaceNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:prize_search_table_column_SerailNumber"),
            value: "RegistartionDetails.Round.SerailNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.text || "-"}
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
            label: t("common:age_breed_check_table_column_CamelCategoryName"),
            value: "RegistartionDetails.Camel.CamelCategoryName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_gender"),
            value: "RegistartionDetails.Camel.GenderName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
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
            label: t("common:renewal_request_table_column_ParticipantNumber"),
            value: "RegistartionDetails.Participants.ParticipantNumber",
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
            label: t("common:age_breed_check_table_column_NeckNumber"),
            value: "RegistartionDetails.NeckNumber",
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
                {cellData?.data?.RegistartionDetails?.Camel?.AgeCheckPending ? (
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
                {cellData?.data?.RegistartionDetails?.Camel
                  ?.BreedCheckPending ? (
                  <Yes />
                ) : (
                  <No />
                )}
              </TableBlackText>
            ),
          },
          {
            label: t("common:re_rank_table_column_InitialRank"),
            value: "InitialRank",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:re_rank_table_column_NewRank"),
            value: "NewRank",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:re_rank_table_column_FinalRank"),
            value: "FinalRank",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:race_results_table_column_LabTest"),
            value: "TestResultLabel",
            alignment: "center",
            cellRender: (cellData: any) => (
              <Tooltip placement="top" title={cellData?.data?.TestResultLabel}>
                {cellData?.data?.TestResult == 1 ? (
                  <Icons.StatusPaused />
                ) : cellData?.data?.TestResult == 2 ? (
                  <Icons.SuccessFilled />
                ) : cellData?.data?.TestResult == 3 ? (
                  <Icons.CloseFilled />
                ) : null}
              </Tooltip>
            ),
          },
          {
            label: "",
            value: "Action",
            alignment: "center",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                ) &&
                cellData?.data?.RegistartionDetails?.Round?.RaceResultStatus ===
                  1 &&
                cellData?.data?.FinalRank ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_re_rank")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handelReRank(cellData?.data);
                      }}
                    >
                      <Icons.ReRank />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                ) &&
                cellData?.data?.RegistartionDetails?.Round?.RaceResultStatus ===
                  1 &&
                _.isNull(cellData?.data?.FinalRank) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_revert")}
                  >
                    <Buttons.Ghost
                      onClick={() => handelReRankRevert(cellData?.data)}
                    >
                      <Icons.Revert />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
              </Space>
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
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:re_ranking_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={reRankAdditionalColumns(t, router?.locale)}
            additionalButtons={
              useCreateEditDeleteAccess(
                _.trimStart(router.pathname, "/"),
                "Edit"
              ) &&
              resultListForReRank?.length > 0 &&
              !reRankProcessStatus?.IsRunning ? (
                <Buttons.Button
                  onClick={() => {
                    handleBulkReRank();
                  }}
                >
                  {t("common:button_text_bulk_re_rank")}
                </Buttons.Button>
              ) : null
            }
          />
        }
      >
        {resultListForReRankStatus === "loading" ? (
          <TableLoader />
        ) : resultListForReRank?.length < 1 ? (
          <NotFound description={t("common:no_re_rank")} />
        ) : (
          <Table
            columns={columns}
            dataSource={resultListForReRank}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { RegistrationId: any; RegistartionDetails: any }) =>
              row.RegistrationId
                ? row.RegistrationId
                : row.RegistartionDetails.Id
            }
            pagination={paginationConfig}
            rowClassName={rowClassName}
          />
        )}
      </Card> */}
      <PopConfirmModal
        open={confirmReRankRevertModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmReRankRevertModalVisible}
        onClick={() => {
          handelConfirmReRankRevert();
        }}
        message={localizedStringByCode || t("common:rounds_close_confirm_text")}
      />
    </Fragment>
  );
}

export default ReRankList;
