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
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText, TableYellowText } from "../../Titles";
import Tooltip from "../../CustomTooltip";
import Icons from "../../Icons";
import { No, Yes } from "../../Statuses";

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

  useEffect(() => {
    setFetchDataNow(true);
    if (typeof window !== "undefined") {
      const pageGoToDetails = sessionStorage.getItem("page_go_to_details");
      if (pageGoToDetails === "true") {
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
          beginIndex: "",
          endIndex: "",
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
      <DevExpressTable
        data={labResults?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            BloodTestLabel:
              val.BloodTestResult == 1
                ? t("common:table_tooltip_pending")
                : val.BloodTestResult == 2
                ? t("common:table_tooltip_passed")
                : val.BloodTestResult == 3
                ? t("common:table_tooltip_failed")
                : "",
            UrineTestLabel:
              val.UrineTestResult == 1
                ? t("common:table_tooltip_pending")
                : val.UrineTestResult == 2
                ? t("common:table_tooltip_passed")
                : val.UrineTestResult == 3
                ? t("common:table_tooltip_failed")
                : "",
            BloodSampleCollectedLabel: val.BloodSampleCollected
              ? t("common:statuses_text_yes")
              : t("common:statuses_text_no"),
            UrineSampleCollectedLabel: val.UrineSampleCollected
              ? t("common:statuses_text_yes")
              : t("common:statuses_text_no"),
          })
        )}
        loading={labResultsStatus === "loading"}
        emptyTableMessage={t("common:no_lab_results")}
        tableTitle={t("common:lab_results_card_title")}
        tableSubTitle={false}
        additionalButtons={
          <Space>
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Create"
            ) &&
            _.filter(labResults, (entry) => entry?.FinalResult === 3).length >
              0 ? (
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
                loading={buttonLoader === "loading"}
              >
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
            _.filter(labResults, (entry) => entry?.FinalResult === 3).length >
              0 ? (
              <Buttons.Button onClick={() => {}}>
                {t("common:button_text_download_failed_result")}
              </Buttons.Button>
            ) : null}
          </Space>
        }
        columns={[
          {
            label: t("common:lab_result_table_column_TestNumber"),
            value: "TestNumber",
            cellRender: (cellData: any) => (
              <Buttons.Ghost
                onClick={() => {
                  handleTestNoClick(cellData?.data?.Id);
                }}
                style={{ padding: 0 }}
              >
                <TableYellowText>{cellData?.text}</TableYellowText>
              </Buttons.Ghost>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_Event"),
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
            label: t("common:trophy_qualification_table_column_Race"),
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
            label: t("common:trophy_qualification_table_column_Track"),
            value:
              router?.locale === "ar"
                ? "RaceResult.RegistartionDetails.Races.TrackNameA"
                : "RaceResult.RegistartionDetails.Races.TrackNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Races
                    ?.TrackNameE ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Races
                    ?.TrackNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_NeckNumber"),
            value: "RaceResult.RegistartionDetails.NeckNumber",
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
              <TableGreyText>{cellData.text}</TableGreyText>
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
            label: t("common:lab_result_table_column_TrainerNumber"),
            value:
              "RaceResult.RegistartionDetails.Trainer.DisplayParticipantNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_result_table_column_TrainerName"),
            value:
              router?.locale === "ar"
                ? "RaceResult.RegistartionDetails.Trainer.ParticipantNameA"
                : "RaceResult.RegistartionDetails.Trainer.ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Trainer
                    ?.ParticipantNameE ||
                  cellData?.data?.RaceResult?.RegistartionDetails?.Trainer
                    ?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_result_table_column_SampleSerialNumber"),
            value: "SampleSerialNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_Docs"),
            value: "Documents",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                ) &&
                !_.isEmpty(filters) &&
                filters?.raceId !== "" ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_add_new")}
                  >
                    <Buttons.Ghost
                      onClick={() => handleDocumentAddClick(cellData?.data)}
                    >
                      <Icons.AddGrid />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                ) &&
                !_.isEmpty(filters) &&
                filters?.raceId !== "" ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_explore")}
                  >
                    <Buttons.Ghost
                      onClick={() => handleDocumentViewerClick(cellData?.data)}
                    >
                      <Icons.ImportDark />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
              </Space>
            ),
          },
          {
            label: t("common:lab_result_table_column_BloodTest"),
            value: "BloodTestLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.BloodTestResult == 1 ? (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_pending")}
                >
                  <Buttons.Ghost
                    onClick={() => handleBloodTest(cellData?.data)}
                  >
                    <Icons.StatusPaused />
                  </Buttons.Ghost>
                </Tooltip>
              ) : cellData?.data?.BloodTestResult == 2 ? (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_passed")}
                >
                  <Buttons.Ghost
                    onClick={() => handleBloodTest(cellData?.data)}
                  >
                    <Icons.SuccessFilled />
                  </Buttons.Ghost>
                </Tooltip>
              ) : cellData?.data?.BloodTestResult == 3 ? (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_failed")}
                >
                  <Buttons.Ghost
                    onClick={() => handleBloodTest(cellData?.data)}
                  >
                    <Icons.CloseFilled />
                  </Buttons.Ghost>
                </Tooltip>
              ) : null,
          },
          {
            label: t("common:lab_result_table_column_UrineTest"),
            value: "UrineTestLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.UrineTestResult == 1 ? (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_pending")}
                >
                  <Buttons.Ghost
                    onClick={() => handleUrineTest(cellData?.data)}
                  >
                    <Icons.StatusPaused />
                  </Buttons.Ghost>
                </Tooltip>
              ) : cellData?.data?.UrineTestResult == 2 ? (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_passed")}
                >
                  <Buttons.Ghost
                    onClick={() => handleUrineTest(cellData?.data)}
                  >
                    <Icons.SuccessFilled />
                  </Buttons.Ghost>
                </Tooltip>
              ) : cellData?.data?.UrineTestResult == 3 ? (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_failed")}
                >
                  <Buttons.Ghost
                    onClick={() => handleUrineTest(cellData?.data)}
                  >
                    <Icons.CloseFilled />
                  </Buttons.Ghost>
                </Tooltip>
              ) : null,
          },
          {
            label: t("common:lab_result_table_column_Result"),
            value: "RaceResult.TestResultString",
            alignment: "center",
            cellRender: (cellData: any) => (
              <Tooltip
                placement="top"
                title={cellData?.data?.RaceResult?.TestResultString}
              >
                {cellData?.data?.FinalResult == 1 ? (
                  <Icons.StatusPaused />
                ) : cellData?.data?.FinalResult == 2 ? (
                  <Icons.SuccessFilled />
                ) : cellData?.data?.FinalResult == 3 ? (
                  <Icons.CloseFilled />
                ) : null}
              </Tooltip>
            ),
          },
          {
            label: "",
            value: "pdf",
            allowFiltering: false,
            alignment: "center",
            cellRender: (cellData: any) => (
              <Tooltip placement="top" title={t("common:table_tooltip_print")}>
                <Icons.FilePDF />
              </Tooltip>
            ),
          },
          {
            label: t("common:search_camels_table_column_age"),
            value: "RaceResult.RegistartionDetails.Camel.AgeName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:lab_test_results_table_column_BloodSampleCollected"
            ),
            value: "BloodSampleCollectedLabel",
            visible: false,
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.BloodSampleCollected ? <Yes /> : <No />}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_BloodSubstance"),
            value: "BloodSubstance",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_BloodTestComment"),
            value: "BloodTestComment",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_BloodTestedBy"),
            value: "BloodTestedBy",
            visible: false,
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_BloodTestedTime"),
            value: "BloodTestedTime",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.BloodTestedTime
                  ? moment(cellData?.data?.BloodTestedTime).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_SmapleCollectedBy"),
            value: "SmapleCollectedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_SampleCollcetdTime"),
            value: "SampleCollcetdTime",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.SampleCollcetdTime
                  ? moment(cellData?.data?.SampleCollcetdTime).format(
                      "DD/MM/YYYY"
                    )
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_CamelCategoryName"),
            value: "RaceResult.RegistartionDetails.Camel.CamelCategoryName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_RaceCategoryName"),
            value: "RaceResult.RegistartionDetails.Races.CategoryName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_NationalityName"),
            value:
              "RaceResult.RegistartionDetails.Participants.NationalityName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_DcrcNumber"),
            value: "DcrcNumber",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_SerialNumber"),
            value: "SerialNumber",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:lab_test_results_table_column_UrineSampleCollected"
            ),
            value: "UrineSampleCollectedLabel",
            visible: false,
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.UrineSampleCollected ? <Yes /> : <No />}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_UrineSubstance"),
            value: "UrineSubstance",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_UrineTestComment"),
            value: "UrineTestComment",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_UrineTestedBy"),
            value: "UrineTestedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:lab_test_results_table_column_UrineTestedTime"),
            value: "UrineTestedTime",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.UrineTestedTime
                  ? moment(cellData?.data?.UrineTestedTime).format("DD/MM/YYYY")
                  : " - "}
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
        ]}
      />
      {/* <Card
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
                    loading={buttonLoader === "loading"}
                  >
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
        }
      >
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
      </Card> */}
      <DocumentUpload keyValue={selectedLabResult?.Id} docSource="LBT" />
      <DocumentViewer keyValue={selectedLabResult?.Id} docSource="LBT" />
    </Fragment>
  );
}

export default LabResultsList;
