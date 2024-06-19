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
    <Card
      title={
        <CardTitle
          title={t("common:new_registration_races_card_title")}
          subTitle={false}
        />
      }>
      {raceListForRegistrationStatus === "loading" ? (
        <TableLoader />
      ) : raceListForRegistration?.length < 1 ? (
        <NotFound description={t("common:no_races_for_registration")} />
      ) : (
        <Table
          columns={newRegistrarionRaceColumns(t, router?.locale)}
          dataSource={_.sortBy(raceListForRegistration, ["Category"])}
          scroll={{ x: 1000 }}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={false}
          rowClassName={rowClassName}
          onRow={(record: any, rowIndex: number) => {
            return {
              onClick: (event: any) => {
                setSelectedRoundId(null);
                dispatch(resetCamelListForRegistration());
                setSelectedRaceId(record?.Id);
                dispatch(
                  getRoundForRegistration({
                    raceId: record?.Id,
                  }) as any
                );
              }, // click row
            };
          }}
        />
      )}
    </Card>
  );
}

export default RacesList;
