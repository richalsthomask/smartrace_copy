import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  preTestResultAdditionalColumns,
  preTestResultColumns,
} from "../../../lib/columns";
import {
  documentUploadFormToggler,
  documentViewerToggler,
  formModalToggler,
  formModalTwoToggler,
  getTestResult,
  setFilteredCamelsList,
  setFilteredParticipantsList,
} from "../../../store/slices/commonSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  bulkPretestResultPass,
  createPretestBulkFine,
  getPreTestResultList,
  setFilters,
} from "../../../store/slices/preTestResultSlice";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import DocumentUpload from "../../DocumentUpload";
import DocumentViewer from "../../DocumentViewer";
import { Space } from "antd";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import Buttons from "../../Buttons";
import Popconfirm from "../../../components/CustomPopconfirm";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import PopConfirmModal from "../../PopConfirmModal";
import { getLabSubstanceListByType } from "../../../store/slices/labResultSlice";
import {
  setFilteredEventListForRace,
  setFilteredRaceListByEvent,
  setFilteredRoundListByRace,
} from "../../../store/slices/eventsSlice";

function PreTestResultsList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setSetSelectedPreTestResult,
  selectedPreTestResult,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setSetSelectedPreTestResult: any;
  selectedPreTestResult: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [btnLoading, setBtnLoading] = useState(false);
  const [confirmBulkFineModalVisible, setConfirmBulkFineModalVisible] =
    useState(false);
  const [confirmPassAllModalVisible, setConfirmPassAllModalVisible] =
    useState(false);
  const [fetchDataNow, setFetchDataNow] = useState(false);

  const { eventListForRace, raceListByEvent, roundListByRace } = useSelector(
    (state: any) => state.events
  );
  const { preTestResults, preTestResultsStatus, TotalRecords, filters } =
    useSelector((state: any) => state.preTestResult);
  const { camelsList, participantsList } = useSelector(
    (state: any) => state.common
  );

  useEffect(() => {
    setFetchDataNow(true);
    if (typeof window !== "undefined") {
      const pageGoToDetails = sessionStorage.getItem("page_go_to_details");
      console.log("page go to details", pageGoToDetails);
      if (pageGoToDetails === "true") {
        const tempFilter = sessionStorage.getItem("pre_test_result_filter");
        const tempParticipantList = sessionStorage.getItem(
          "participants_filtered_list"
        );
        const tempCamelList = sessionStorage.getItem("camels_filtered_list");
        const tempEventListForRace = sessionStorage.getItem(
          "events_list_for_race_filtered_list"
        );
        const tempRaceListByEvent = sessionStorage.getItem(
          "race_list_by_event_filtered_list"
        );
        const tempRoundListByRace = sessionStorage.getItem(
          "round_list_by_race_filtered_list"
        );
        if (typeof tempParticipantList === "string") {
          const part = JSON.parse(tempParticipantList);
          dispatch(setFilteredParticipantsList(part));
        }
        if (typeof tempCamelList === "string") {
          const came = JSON.parse(tempCamelList);
          dispatch(setFilteredCamelsList(came));
        }
        if (typeof tempEventListForRace === "string") {
          const evt = JSON.parse(tempEventListForRace);
          dispatch(setFilteredEventListForRace(evt));
        }
        if (typeof tempRaceListByEvent === "string") {
          const race = JSON.parse(tempRaceListByEvent);
          dispatch(setFilteredRaceListByEvent(race));
        }
        if (typeof tempRoundListByRace === "string") {
          const evt = JSON.parse(tempRoundListByRace);
          dispatch(setFilteredRoundListByRace(evt));
        }
        if (typeof tempFilter === "string") {
          let fil = JSON.parse(tempFilter);
          dispatch(setFilters(fil));
        }

        sessionStorage.removeItem("page_go_to_details");
      }
    }
  }, []);

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      sessionStorage.setItem("pre_test_result_filter", JSON.stringify(filters));
      sessionStorage.setItem(
        "participants_filtered_list",
        JSON.stringify(participantsList)
      );
      sessionStorage.setItem(
        "camels_filtered_list",
        JSON.stringify(camelsList)
      );
      sessionStorage.setItem(
        "events_list_for_race_filtered_list",
        JSON.stringify(eventListForRace)
      );
      sessionStorage.setItem(
        "race_list_by_event_filtered_list",
        JSON.stringify(raceListByEvent)
      );
      sessionStorage.setItem(
        "round_list_by_race_filtered_list",
        JSON.stringify(roundListByRace)
      );
    }
  }, [
    filters,
    participantsList,
    camelsList,
    eventListForRace,
    raceListByEvent,
    roundListByRace,
    preTestResults,
  ]);

  console.log("pre_test_result_filter", filters);

  const handleTestNoClick = (PreTestResultId: any) => {
    sessionStorage.setItem("page_go_to_details", "true");
    router.push({
      pathname: "/ResultManagement/PreTestResults/[PreTestResultId]",
      query: { PreTestResultId: PreTestResultId },
    });
  };

  const handleBloodTest = async (result: any) => {
    setSetSelectedPreTestResult(result);
    dispatch(formModalToggler(true));
    dispatch(getTestResult({}) as any);
    dispatch(
      getLabSubstanceListByType({
        labSubstanceType: 1,
      }) as any
    );
  };

  const handleUrineTest = async (result: any) => {
    setSetSelectedPreTestResult(result);
    dispatch(formModalTwoToggler(true));
    dispatch(getTestResult({}) as any);
    dispatch(
      getLabSubstanceListByType({
        labSubstanceType: 2,
      }) as any
    );
  };

  const handleDocumentAddClick = (record: any) => {
    setSetSelectedPreTestResult(record);
    dispatch(documentUploadFormToggler(true));
  };

  const handleDocumentViewerClick = (record: any) => {
    setSetSelectedPreTestResult(record);
    dispatch(documentViewerToggler(true));
  };

  const [columns, setColumns] = useState(
    preTestResultColumns(
      t,
      router?.locale,
      handleBloodTest,
      handleUrineTest,
      handleTestNoClick,
      handleDocumentAddClick,
      handleDocumentViewerClick
    )
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = preTestResults.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `PreTestResultList_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
    setFetchDataNow(true);
  };

  useEffect(() => {
    if (fetchDataNow) {
      fetchData();
    }
  }, [currentPage, pageSize, fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    if (!_.isEmpty(filters)) {
      dispatch(
        getPreTestResultList({
          beginIndex: beginIndex,
          endIndex: endIndex,
          ...filters,
        }) as any
      );
    }
  };

  const handleBulkFine = async () => {
    setConfirmBulkFineModalVisible(true);
  };

  const handleConfirmBulkFine = async () => {
    setBtnLoading(true);
    const data = {
      EventId: filters?.eventId || "",
      RaceId: filters?.raceId || "",
      RoundId: filters?.roundId || "",
      MicrochipNumber: filters?.microchipNumber || "",
      ParticipantId: filters?.participantId || "",
      SampleSerialNumber: filters?.sampleSerialNumber || "",
      TestingDateFrom: filters?.testingDateFrom || "",
      TestingDateTo: filters?.testingDateTo || "",
    };
    const resultAction = await dispatch(createPretestBulkFine(data) as any);
    if (createPretestBulkFine.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:pre_test_result_bulk_fine_success", {
            noOfResults: preTestResults?.length,
          }),
          type: "success",
        })
      );
      setConfirmBulkFineModalVisible(false);
    }
    setBtnLoading(false);
  };

  const handlePassAll = async () => {
    setConfirmPassAllModalVisible(true);
  };

  const handleConfirmPassAll = async () => {
    setBtnLoading(true);
    const data = {
      EventId: filters?.eventId || "",
      RaceId: filters?.raceId || "",
      RoundId: filters?.roundId || "",
      MicrochipNumber: filters?.microchipNumber || "",
      ParticipantId: filters?.participantId || "",
      SampleSerialNumber: filters?.sampleSerialNumber || "",
      TestingDateFrom: filters?.testingDateFrom || "",
      TestingDateTo: filters?.testingDateTo || "",
    };
    const resultAction = await dispatch(bulkPretestResultPass(data) as any);
    if (bulkPretestResultPass.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:pre_test_result_bulk_pass_success", {
            noOfResults: preTestResults?.length,
          }),
          type: "success",
        })
      );
      setConfirmPassAllModalVisible(false);
    }
    setBtnLoading(false);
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
            title={t("common:pre_test_results_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={preTestResultAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Edit"
                ) && preTestResults?.length > 0 ? (
                  <Buttons.Button onClick={() => handleBulkFine()}>
                    {t("common:button_text_bulk_fine")}
                  </Buttons.Button>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Edit"
                ) && preTestResults?.length > 0 ? (
                  <Buttons.Button onClick={() => handlePassAll()}>
                    {t("common:button_text_pass_all")}
                  </Buttons.Button>
                ) : null}
              </Space>
            }
          />
        }>
        {preTestResultsStatus === "loading" ? (
          <TableLoader />
        ) : preTestResults?.length < 1 ? (
          <NotFound description={t("common:no_pre_test_results")} />
        ) : (
          <Table
            columns={columns}
            dataSource={preTestResults}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <DocumentUpload keyValue={selectedPreTestResult?.Id} docSource="PRT" />
      <DocumentViewer keyValue={selectedPreTestResult?.Id} docSource="PRT" />
      <PopConfirmModal
        open={confirmBulkFineModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmBulkFineModalVisible}
        onClick={() => {
          handleConfirmBulkFine();
        }}
        message={t("common:pre_test_results_bulk_fine_confirm_text")}
      />
      <PopConfirmModal
        open={confirmPassAllModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmPassAllModalVisible}
        onClick={() => {
          handleConfirmPassAll();
        }}
        message={t("common:pre_test_results_bulk_pass_confirm_text")}
      />
    </Fragment>
  );
}

export default PreTestResultsList;
