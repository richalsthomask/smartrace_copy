import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  labResultAdditionalColumns,
  labResultColumns,
} from "../../../lib/columns";
import {
  bulkResultPass,
  getLabResultList,
  getLabSubstanceListByType,
  setFilters,
} from "../../../store/slices/labResultSlice";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import moment from "moment";
import _, { filter } from "lodash";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import {
  documentUploadFormToggler,
  documentViewerToggler,
  formModalThreeToggler,
  formModalToggler,
  formModalTwoToggler,
  getTestResult,
  setFilteredCamelsList,
  setFilteredParticipantsList,
} from "../../../store/slices/commonSlice";
import { Space } from "antd";
import Buttons from "../../Buttons";
import Popconfirm from "../../../components/CustomPopconfirm";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import DocumentUpload from "../../DocumentUpload";
import DocumentViewer from "../../DocumentViewer";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import {
  setFilteredEventListForRace,
  setFilteredRaceListByEvent,
  setFilteredRoundListByRace,
} from "../../../store/slices/eventsSlice";

function LabResultsList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setSetSelectedLabResult,
  selectedLabResult,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setSetSelectedLabResult: any;
  selectedLabResult: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [fetchDataNow, setFetchDataNow] = useState(false);

  const { labResults, labResultsStatus, TotalRecords, filters, buttonLoader } =
    useSelector((state: any) => state.labResult);
  const { eventListForRace, raceListByEvent, roundListByRace } = useSelector(
    (state: any) => state.events
  );
  const { camelsList, participantsList } = useSelector(
    (state: any) => state.common
  );

  console.log("filters", filters);

  useEffect(() => {
    setFetchDataNow(true);
    if (typeof window !== "undefined") {
      const pageGoToDetails = sessionStorage.getItem("page_go_to_details");
      console.log("page go to details", pageGoToDetails);
      if (pageGoToDetails === "true") {
        console.log("11");
        const tempFilter = sessionStorage.getItem("lab_result_filter");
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
          const fil = JSON.parse(tempFilter);
          dispatch(setFilters(fil));
        }
        const payload = {
          ...filters,
          beginIndex: 0,
          endIndex: 9,
        };
        sessionStorage.removeItem("page_go_to_details");
      }
    }
  }, []);

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      sessionStorage.setItem("lab_result_filter", JSON.stringify(filters));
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
    labResults,
  ]);

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      setColumns(
        labResultColumns(
          t,
          router?.locale,
          router?.pathname,
          !_.isEmpty(filters) && filters?.raceId !== "",
          handleBloodTest,
          handleUrineTest,
          handleTestNoClick,
          handleDocumentAddClick,
          handleDocumentViewerClick
        )
      );
    }
  }, [filters]);

  const handleBloodTest = async (result: any) => {
    setSetSelectedLabResult(result);
    dispatch(formModalToggler(true));
    dispatch(getTestResult({}) as any);
    dispatch(
      getLabSubstanceListByType({
        labSubstanceType: 1,
      }) as any
    );
  };

  const handleUrineTest = async (result: any) => {
    setSetSelectedLabResult(result);
    dispatch(formModalTwoToggler(true));
    dispatch(getTestResult({}) as any);
    dispatch(
      getLabSubstanceListByType({
        labSubstanceType: 2,
      }) as any
    );
  };

  const handleTestNoClick = (LabResultId: any) => {
    sessionStorage.setItem("page_go_to_details", "true");
    router.push({
      pathname: "/ResultManagement/LabResults/[LabResultId]",
      query: { LabResultId: LabResultId },
    });
  };

  const handleBulkFine = () => {
    dispatch(formModalThreeToggler(true));
  };

  const handlePassAll = async () => {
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
    const resultAction = await dispatch(bulkResultPass(data) as any);
    if (bulkResultPass.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:lab_result_bulk_pass_success", {
            noOfResults: labResults?.length,
          }),
          type: "success",
        })
      );
    }
  };

  const handleDocumentAddClick = (record: any) => {
    setSetSelectedLabResult(record);
    dispatch(documentUploadFormToggler(true));
  };

  const handleDocumentViewerClick = (record: any) => {
    setSetSelectedLabResult(record);
    dispatch(documentViewerToggler(true));
  };

  const [columns, setColumns] = useState(
    labResultColumns(
      t,
      router?.locale,
      router?.pathname,
      false,
      handleBloodTest,
      handleUrineTest,
      handleTestNoClick,
      handleDocumentAddClick,
      handleDocumentViewerClick
    )
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = labResults.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `LabResultList_${date}`, `Sheet`);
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
        getLabResultList({
          beginIndex: beginIndex,
          endIndex: endIndex,
          ...filters,
        }) as any
      );
    }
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
      return "lab-test-red-row";
    }
  };

  return (
    <Fragment>
      <Card
        title={
          <CardTitle
            title={t("common:lab_results_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={labResultAdditionalColumns(t, router?.locale)}
            additionalButtons={
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Create"
                ) &&
                _.filter(labResults, (entry) => entry?.FinalResult === 3)
                  .length > 0 ? (
                  <Buttons.Button onClick={() => {}}>
                    {t("common:button_text_print_lab_failed_reports")}
                  </Buttons.Button>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Edit"
                ) && labResults?.length > 0 ? (
                  <Popconfirm
                    placement="bottom"
                    title={t("common:popup_confirm_alert_text")}
                    description={t("common:lab_results_bulk_pass_confirm_text")}
                    onConfirm={() => handlePassAll()}
                    okText={t("common:popup_confirm_ok_text")}
                    cancelText={t("common:popup_confirm_cancel_text")}
                    loading={buttonLoader === "loading"}>
                    <Buttons.Button>
                      {t("common:button_text_pass_all")}
                    </Buttons.Button>
                  </Popconfirm>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Edit"
                ) && labResults?.length > 0 ? (
                  <Buttons.Button onClick={() => handleBulkFine()}>
                    {t("common:button_text_bulk_fine")}
                  </Buttons.Button>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Create"
                ) &&
                _.filter(labResults, (entry) => entry?.FinalResult === 3)
                  .length > 0 ? (
                  <Buttons.Button onClick={() => {}}>
                    {t("common:button_text_download_failed_result")}
                  </Buttons.Button>
                ) : null}
              </Space>
            }
          />
        }>
        {labResultsStatus === "loading" ? (
          <TableLoader />
        ) : labResults?.length < 1 ? (
          <NotFound description={t("common:no_lab_results")} />
        ) : (
          <Table
            columns={columns}
            dataSource={labResults}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
            rowClassName={rowClassName}
          />
        )}
      </Card>
      <DocumentUpload keyValue={selectedLabResult?.Id} docSource="LBT" />
      <DocumentViewer keyValue={selectedLabResult?.Id} docSource="LBT" />
    </Fragment>
  );
}

export default LabResultsList;
