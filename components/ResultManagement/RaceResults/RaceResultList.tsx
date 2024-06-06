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
        beginIndex: beginIndex,
        endIndex: endIndex,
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
      <Card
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
                  }}>
                  {t("common:btn_text_swap_registration")}
                </Buttons.Button>
              ) : (
                false
              )
            }
          />
        }>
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
      </Card>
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
