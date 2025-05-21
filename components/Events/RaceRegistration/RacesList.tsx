import React from "react";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { useDispatch, useSelector } from "react-redux";
import { newRegistrarionRaceColumns } from "../../../lib/columns";
import { useRouter } from "next/router";
import {
  getRoundForRegistration,
  resetCamelListForRegistration,
} from "../../../store/slices/raceRegistrationSlice";
import _ from "lodash";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";

function RacesList({
  setSelectedRaceId,
  setSelectedRoundId,
  selectedRaceId,
}: {
  setSelectedRaceId: any;
  setSelectedRoundId: any;
  selectedRaceId: any;
}) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { raceListForRegistration, raceListForRegistrationStatus } =
    useSelector((state: any) => state.raceRegistrations);

  const rowClassName = (record: any) => {
    if (record.Id == selectedRaceId) {
      return "selected-race-row";
    }
    if (record?.Category === 1) {
      return "sheikh-race-row";
    }
  };

  return (
    // <>  <Card
    //     title={
    //       <CardTitle
    //         title={t("common:new_registration_races_card_title")}
    //         subTitle={false}
    //       />
    //     }
    //   >
    //     {raceListForRegistrationStatus === "loading" ? (
    //       <TableLoader />
    //     ) : raceListForRegistration?.length < 1 ? (
    //       <NotFound description={t("common:no_races_for_registration")} />
    //     ) : (
    //       <Table
    //         columns={newRegistrarionRaceColumns(t, router?.locale)}
    //         dataSource={_.sortBy(raceListForRegistration, ["Category"])}
    //         scroll={{ x: 1000 }}
    //         rowKey={(row: { Id: any }) => row.Id}
    //         pagination={false}
    //         rowClassName={rowClassName}
    //         onRow={(record: any, rowIndex: number) => {
    //           return {
    //             onClick: (event: any) => {
    //               setSelectedRoundId(null);
    //               dispatch(resetCamelListForRegistration());
    //               setSelectedRaceId(record?.Id);
    //               dispatch(
    //                 getRoundForRegistration({
    //                   raceId: record?.Id,
    //                 }) as any
    //               );
    //             }, // click row
    //           };
    //         }}
    //       />
    //     )}
    //   </Card>
    // </>
    <DevExpressTable
      data={_.sortBy(raceListForRegistration, ["Category"])}
      loading={raceListForRegistrationStatus === "loading"}
      emptyTableMessage={t("common:no_races_for_registration")}
      tableTitle={t("common:new_registration_races_card_title")}
      tableSubTitle={false}
      enableButtons={false}
      onRowClick={(record: any, rowIndex: number) => {
        setSelectedRoundId(null);
        dispatch(resetCamelListForRegistration());
        setSelectedRaceId(record?.Id);
        dispatch(
          getRoundForRegistration({
            raceId: record?.Id,
          }) as any
        );
      }}
      columns={[
        {
          label: t("common:age_breed_check_table_column_Event"),
          value: router?.locale === "ar" ? "EventNameA" : "EventNameE",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text ||
                cellData?.data?.EventsNameE ||
                cellData?.data?.EventsNameA ||
                "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:age_breed_check_table_column_Races"),
          value: router?.locale === "ar" ? "RaceNameA" : "RaceNameE",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text ||
                cellData?.data?.RaceNameE ||
                cellData?.data?.RaceNameA ||
                "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:search_camels_table_column_age"),
          value: "AgeName",
          cellRender: (cellData: any) => (
            <TableGreyText>{cellData.text}</TableGreyText>
          ),
        },
        {
          label: t("common:trophy_qualification_table_column_Track"),
          value: router?.locale === "ar" ? "TrackNameA" : "TrackNameE",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text ||
                cellData?.data?.TrackNameE ||
                cellData?.data?.TrackNameA ||
                "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:races_table_column_category"),
          value: "CategoryName",
          cellRender: (cellData: any) => (
            <TableGreyText>{cellData.text || "_"}</TableGreyText>
          ),
        },
        {
          label: t(
            "common:age_breed_check_table_column_DisplayRaceExecutionDate"
          ),
          value: "DisplayRaceExecutionDate",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:races_table_column_TimingName"),
          value: "TimingName",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
        {
          label: t("common:races_table_column_Distance"),
          value: "Distance",
          cellRender: (cellData: any) => (
            <TableBlackText noWrap={false}>
              {cellData.text || "-"}
            </TableBlackText>
          ),
        },
      ]}
    />
  );
}

export default RacesList;
