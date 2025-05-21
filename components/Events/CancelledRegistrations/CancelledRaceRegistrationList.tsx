import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  cancelledRaceRegistrationAdditionalColumns,
  cancelledRaceRegistrationColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import Table from "../../../components/CustomTable";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { getCancelledRaceRegistrations } from "../../../store/slices/raceRegistrationSlice";
import _ from "lodash";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { No, Yes } from "../../Statuses";

function CancelledRaceRegistrationList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    cancelledRaceRegistrations,
    cancelledRaceRegistrationsStatus,
    TotalRecords,
    filters,
  } = useSelector((state: any) => state.raceRegistrations);

  const [columns, setColumns] = useState(
    cancelledRaceRegistrationColumns(t, router?.locale)
  );

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = cancelledRaceRegistrations.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          const title = _.capitalize(column.title);
          acc[title] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(
      filteredData,
      `CancelledRaceRegistrations_${date}`,
      `Sheet`
    );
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
      getCancelledRaceRegistrations({
        ...filters,
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  return (
    // <>  <Card
    //     title={
    //       <CardTitle
    //         title={t("common:cancelled_race_registrations_card_title")}
    //         subTitle={false}
    //       />
    //     }
    //     extra={
    //       <ExtraContent
    //         columns={columns}
    //         setColumns={setColumns}
    //         handleExportClick={handleExportClick}
    //         additionalColumns={cancelledRaceRegistrationAdditionalColumns(
    //           t,
    //           router?.locale
    //         )}
    //         additionalButtons={false}
    //       />
    //     }
    //   >
    //     {cancelledRaceRegistrationsStatus === "loading" ? (
    //       <TableLoader />
    //     ) : cancelledRaceRegistrations?.length < 1 ? (
    //       <NotFound description={t("common:no_cancelled_race_registrations")} />
    //     ) : (
    //       <Table
    //         columns={columns}
    //         dataSource={cancelledRaceRegistrations}
    //         scroll={{ x: 1000 }}
    //         currentPage={currentPage}
    //         onChange={handleTableChange}
    //         rowKey={(row: { Id: any }) => row.Id}
    //         pagination={paginationConfig}
    //       />
    //     )}
    //   </Card>
    // </>
    <DevExpressTable
      data={cancelledRaceRegistrations?.map(
        (val: { [x: string]: any; IsActive: boolean }) => ({
          ...val,
          IsPublishedLabel: val.IsPublished
            ? t("statuses_text_yes")
            : t("statuses_text_no"),
        })
      )}
      loading={cancelledRaceRegistrationsStatus === "loading"}
      emptyTableMessage={t("common:no_cancelled_race_registrations")}
      tableTitle={t("common:cancelled_race_registrations_card_title")}
      tableSubTitle={false}
      columns={[
        {
          label: t("common:age_breed_check_table_column_Event"),
          value:
            router?.locale === "ar" ? "Event.EventsNameA" : "Event.EventsNameE",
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
          label: t("common:cancelled_race_registration_table_column_Published"),
          value: "IsPublishedLabel",
          alignment: "center",
          cellRender: (cellData: any) =>
            cellData?.data?.IsPublished ? <Yes /> : <No />,
        },
        {
          label: t("common:cancelled_race_registration_table_column_deletedBy"),
          value: "DeletedBy",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || " _ "}
            </TableBlackText>
          ),
        },
        {
          label: t(
            "common:cancelled_race_registration_table_column_deletedDate"
          ),
          value: "DeletedDate",
          dataType: "date",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData?.data?.DeletedDate
                ? moment(cellData?.data?.DeletedDate).format("DD/MM/YYYY HH:mm")
                : " - "}
            </TableBlackText>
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
  );
}

export default CancelledRaceRegistrationList;
