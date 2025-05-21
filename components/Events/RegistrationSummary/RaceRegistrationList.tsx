import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  raceRegistrationAdditionalColumns,
  raceRegistrationColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../../components/CustomTable";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import Buttons from "../../Buttons";
import {
  formModalThreeToggler,
  formModalToggler,
  formModalTwoToggler,
  getLocalizedStringByCode,
} from "../../../store/slices/commonSlice";
import {
  createNewTrophyQualification,
  getRaceRegistrationList,
  revertRegistrationCancellation,
  unRegisterRace,
} from "../../../store/slices/raceRegistrationSlice";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import PopConfirmModal from "../../PopConfirmModal";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { Available, Deleted } from "../../Statuses";
import Icons from "../../Icons";
import Tooltip from "../../CustomTooltip";
import { Space } from "antd";

function RaceRegistrationList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  selectedRoundId,
  selectedRaceId,
  selectedEventId,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  selectedRoundId: any;
  selectedRaceId: any;
  selectedEventId: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { raceRegistrations, fetchingStatus, TotalRecords, filters } =
    useSelector((state: any) => state.raceRegistrations);
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const [recordToDelete, setRecordToDelete] = useState<any>(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [
    confirmRaceUnRegistrationModalVisible,
    setConfirmRaceUnRegistrationModalVisible,
  ] = useState(false);
  const [
    confirmRaceRevertRegistrationModalVisible,
    setConfirmRaceRevertRegistrationModalVisible,
  ] = useState(false);
  const [
    confirmRaceQualificationRegistrationModalVisible,
    setConfirmRaceQualificationRegistrationModalVisible,
  ] = useState(false);

  const handleUnRegistration = async (camel: any) => {
    setConfirmRaceUnRegistrationModalVisible(true);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_RGS_CFM_REG_CANCEL",
      }) as any
    );
    setRecordToDelete(camel?.Id);
  };

  const handleConfirmRaceUnRegistration = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      unRegisterRace({
        Id: recordToDelete,
      }) as any
    );
    if (unRegisterRace.fulfilled.match(resultAction)) {
      setConfirmRaceUnRegistrationModalVisible(false);

      const messageCode =
        resultAction?.payload?.data == -1
          ? "SMR_RCS_REG_MSG_RESULT_EXIST"
          : resultAction?.payload?.data == 0
          ? "SMR_RCS_REG_MSG_UNREG_FAILED"
          : "SMR_RCS_REG_MSG_UNREG_SUCCESS";
      const message = await dispatch(
        getLocalizedStringByCode({ resourceCode: messageCode }) as any
      );
      dispatch(
        createNotification({
          message:
            message?.payload?.data ||
            t("common:race_registration_successfully"),
          type:
            messageCode === "SMR_RCS_REG_MSG_UNREG_SUCCESS"
              ? "success"
              : messageCode === "SMR_RCS_REG_MSG_UNREG_FAILED"
              ? "error"
              : "warning",
        })
      );
      fetchData();
    }
    setBtnLoading(false);
  };

  const handleRevertRegistrationCancellation = async (camel: any) => {
    setConfirmRaceRevertRegistrationModalVisible(true);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_RGS_CFM_REG_REVERT",
      }) as any
    );
    setRecordToDelete(camel?.Id);
  };

  const handleConfirmRevertRegistrationCancellation = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      revertRegistrationCancellation({
        Id: recordToDelete,
      }) as any
    );
    if (revertRegistrationCancellation.fulfilled.match(resultAction)) {
      setConfirmRaceUnRegistrationModalVisible(false);
      const messageCode =
        resultAction?.payload?.data == -1
          ? "SMR_RCS_REG_MSG_RESULT_EXIST"
          : resultAction?.payload?.data == 0
          ? "SMR_RCS_REG_MSG_UNREG_FAILED"
          : "SMR_RCS_REG_MSG_UNREG_SUCCESS";
      const message = await dispatch(
        getLocalizedStringByCode({ resourceCode: messageCode }) as any
      );
      dispatch(
        createNotification({
          message:
            message?.payload?.data ||
            t("common:race_registration_successfully"),
          type:
            messageCode === "SMR_RCS_REG_MSG_UNREG_SUCCESS"
              ? "success"
              : messageCode === "SMR_RCS_REG_MSG_UNREG_FAILED"
              ? "error"
              : "warning",
        })
      );
      fetchData();
    }
    setBtnLoading(false);
  };

  const handleCreateNewTrophyQualification = async (camel: any) => {
    setConfirmRaceQualificationRegistrationModalVisible(true);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_RGS_CFM_REG_TRP_QUALIFICATION",
      }) as any
    );
    setRecordToDelete(camel);
  };

  const handleCofirmCreateNewTrophyQualification = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      createNewTrophyQualification({
        CamelId: recordToDelete?.Camel?.Id,
        RoundId: recordToDelete?.Round?.IdLong,
      }) as any
    );
    if (createNewTrophyQualification.fulfilled.match(resultAction)) {
      setConfirmRaceQualificationRegistrationModalVisible(false);
      const messageCode =
        resultAction?.payload?.data < 0
          ? "SMR_RCS_REG_MSG_QLF_EXIST"
          : resultAction?.payload?.data == 0
          ? "SMR_RCS_REG_MSG_QLF_FAILED"
          : resultAction?.payload?.data > 0
          ? "SMR_RCS_REG_MSG_QLF_SUCCESS"
          : "";
      const message = await dispatch(
        getLocalizedStringByCode({ resourceCode: messageCode }) as any
      );
      dispatch(
        createNotification({
          message:
            message?.payload?.data ||
            t("common:race_registration_successfully"),
          type:
            messageCode === "SMR_RCS_REG_MSG_QLF_SUCCESS"
              ? "success"
              : messageCode === "SMR_RCS_REG_MSG_QLF_FAILED"
              ? "error"
              : "warning",
        })
      );
      fetchData();
    }
    setBtnLoading(false);
  };

  const [columns, setColumns] = useState(
    raceRegistrationColumns(
      t,
      router?.locale,
      router?.pathname,
      handleUnRegistration,
      handleRevertRegistrationCancellation,
      handleCreateNewTrophyQualification
    )
  );

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = raceRegistrations.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `RaceRegistrations_${date}`, `Sheet`);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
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
      getRaceRegistrationList({
        ...filters,
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  const rowClassName = (record: any) => {
    if (!record?.IsTrophyQualified) {
      return "lab-test-red-row";
    }
    if (record?.IsDeleted) {
      return "reg-test-red-row";
    }
  };

  return (
    <Fragment>
      <DevExpressTable
        data={raceRegistrations?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            IsDeletedLabel: val.IsDeleted
              ? t("common:statuses_text_deleted")
              : t("common:statuses_text_available"),
          })
        )}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_race_registrations")}
        tableTitle={t("common:race_registrations_card_title")}
        tableSubTitle={false}
        additionalButtons={
          <Fragment>
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Create"
            ) &&
            selectedRoundId &&
            selectedEventId &&
            selectedRaceId &&
            _.filter(
              raceRegistrations,
              (raceRegister) => !raceRegister?.IsTrophyQualified
            )?.length > 0 ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalTwoToggler(true));
                  dispatch(
                    getLocalizedStringByCode({
                      resourceCode: "SMR_RCS_RGS_SMS_QUALIFICATION",
                    }) as any
                  );
                }}
              >
                {t("common:btn_text_send_qualified_message")}
              </Buttons.Button>
            ) : null}
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Create"
            ) &&
            selectedRoundId &&
            selectedEventId &&
            selectedRaceId &&
            _.filter(
              raceRegistrations,
              (raceRegister) => raceRegister?.IsTrophyQualified
            )?.length > 0 ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalThreeToggler(true));
                  dispatch(
                    getLocalizedStringByCode({
                      resourceCode: "SMR_RCS_RGS_SMS_DISQUALIFICATION",
                    }) as any
                  );
                }}
              >
                {t("common:btn_text_send_dis_qualified_message")}
              </Buttons.Button>
            ) : null}
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Create"
            ) &&
            selectedRoundId &&
            selectedEventId &&
            selectedRaceId ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalToggler(true));
                }}
              >
                {t("common:btn_text_quick_registration")}
              </Buttons.Button>
            ) : null}
          </Fragment>
        }
        columns={[
          {
            label: t("common:age_breed_check_table_column_Event"),
            value:
              router?.locale === "ar"
                ? "Event.EventsNameA"
                : "Event.EventsNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Event?.EventsNameE ||
                  cellData?.data?.Event?.EventsNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_Races"),
            value:
              router?.locale === "ar" ? "Races.RaceNameA" : "Races.RaceNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Races?.RaceNameE ||
                  cellData?.data?.Races?.RaceNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_Round"),
            value:
              router?.locale === "ar" ? "Round.RoundNameA" : "Round.RoundNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Round?.RoundNameE ||
                  cellData?.data?.Round?.RoundNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_participant_number"),
            value: "Participants.DisplayParticipantNumber",
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_participant"),
            value:
              router?.locale === "ar"
                ? "Participants.ParticipantNameA"
                : "Participants.ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Participants?.ParticipantNameE ||
                  cellData?.data?.Participants?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_camel_name"),
            value:
              router?.locale === "ar" ? "Camel.CamelNameA" : "Camel.CamelNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Camel?.CamelNameE ||
                  cellData?.data?.Camel?.CamelNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_microchip_number"),
            value: "Camel.MicrochipNumber",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:search_camels_table_column_gender"),
            value: "Camel.GenderName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || ""}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_category"),
            value: "Camel.CamelCategoryName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_age"),
            value: "Camel.AgeName",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || ""}</TableGreyText>
            ),
          },
          {
            label: t("common:trophy_qualification_table_column_RaceDate"),
            value: "Races.RaceExecutiondate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.Races?.RaceExecutiondate
                  ? moment(cellData?.data?.Races?.RaceExecutiondate).format(
                      "DD/MM/YYYY"
                    )
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_TimingName"),
            value: "Races.TimingName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " _ "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_NeckNumber"),
            value: "NeckNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " _ "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_IsDeleted"),
            value: "IsDeletedLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsDeleted ? <Deleted /> : <Available />,
          },
          {
            label: "",
            value: "action",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space size={"middle"}>
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Delete"
                ) &&
                !cellData?.data?.IsPublished &&
                !cellData?.data?.IsDeleted ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_un_register")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleUnRegistration(cellData?.data);
                      }}
                    >
                      <Icons.CloseFilled />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Delete"
                ) &&
                !cellData?.data?.IsPublished &&
                cellData?.data?.IsDeleted ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_revert")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleRevertRegistrationCancellation(cellData?.data);
                      }}
                    >
                      <Icons.Revert />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Create"
                ) && !cellData?.data?.IsTrophyQualified ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_qualification")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleCreateNewTrophyQualification(cellData?.data);
                      }}
                    >
                      <Icons.Qualification />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Create"
                ) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_print")}
                  >
                    <Buttons.Ghost onClick={() => {}}>
                      <Icons.Print />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
              </Space>
            ),
          },
          {
            label: t(
              "common:age_breed_check_table_column_CountryOfregistrationName"
            ),
            value: "Participants.CountryOfregistrationName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " _ "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_NationalityName"),
            value: "Participants.NationalityName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " _ "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_raceCategory"),
            value: "Races.CategoryName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " _ "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_track"),
            value:
              router?.locale === "ar" ? "Races.TrackNameA" : "Races.TrackNameE",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Races?.TrackNameE ||
                  cellData?.data?.Races?.TrackNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_trainer_number"),
            value: "Trainer.ParticipantNumber",
            alignment: "center",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || " _ "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_trainer"),
            value: router?.locale === "ar" ? "TrainerNameA" : "TrainerNameE",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.TrainerNameE ||
                  cellData?.data?.TrainerNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:race_registrations_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={raceRegistrationAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={
              <Fragment>
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Create"
                ) &&
                selectedRoundId &&
                selectedEventId &&
                selectedRaceId &&
                _.filter(
                  raceRegistrations,
                  (raceRegister) => !raceRegister?.IsTrophyQualified
                )?.length > 0 ? (
                  <Buttons.Button
                    onClick={() => {
                      dispatch(formModalTwoToggler(true));
                      dispatch(
                        getLocalizedStringByCode({
                          resourceCode: "SMR_RCS_RGS_SMS_QUALIFICATION",
                        }) as any
                      );
                    }}
                  >
                    {t("common:btn_text_send_qualified_message")}
                  </Buttons.Button>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Create"
                ) &&
                selectedRoundId &&
                selectedEventId &&
                selectedRaceId &&
                _.filter(
                  raceRegistrations,
                  (raceRegister) => raceRegister?.IsTrophyQualified
                )?.length > 0 ? (
                  <Buttons.Button
                    onClick={() => {
                      dispatch(formModalThreeToggler(true));
                      dispatch(
                        getLocalizedStringByCode({
                          resourceCode: "SMR_RCS_RGS_SMS_DISQUALIFICATION",
                        }) as any
                      );
                    }}
                  >
                    {t("common:btn_text_send_dis_qualified_message")}
                  </Buttons.Button>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Create"
                ) &&
                selectedRoundId &&
                selectedEventId &&
                selectedRaceId ? (
                  <Buttons.Button
                    onClick={() => {
                      dispatch(formModalToggler(true));
                    }}
                  >
                    {t("common:btn_text_quick_registration")}
                  </Buttons.Button>
                ) : null}
              </Fragment>
            }
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : raceRegistrations?.length < 1 ? (
          <NotFound description={t("common:no_race_registrations")} />
        ) : (
          <Table
            columns={columns}
            dataSource={raceRegistrations}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
            rowClassName={rowClassName}
          />
        )}
      </Card> */}
      <PopConfirmModal
        open={confirmRaceUnRegistrationModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmRaceUnRegistrationModalVisible}
        onClick={() => {
          handleConfirmRaceUnRegistration();
        }}
        message={
          localizedStringByCode ||
          t("common:regisration_summary_un_register_confirm_text")
        }
      />
      <PopConfirmModal
        open={confirmRaceRevertRegistrationModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmRaceRevertRegistrationModalVisible}
        onClick={() => {
          handleConfirmRevertRegistrationCancellation();
        }}
        message={
          localizedStringByCode ||
          t("common:regisration_summary_revert_register_confirm_text")
        }
      />
      <PopConfirmModal
        open={confirmRaceQualificationRegistrationModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmRaceQualificationRegistrationModalVisible}
        onClick={() => {
          handleCofirmCreateNewTrophyQualification();
        }}
        message={
          localizedStringByCode ||
          t("common:regisration_summary_qualification_register_confirm_text")
        }
      />
    </Fragment>
  );
}

export default RaceRegistrationList;
