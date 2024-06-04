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
import { getRoundForRegistration } from "../../../store/slices/raceRegistrationSlice";

function RacesList({
  setSelectedRaceId,
  selectedRaceId,
}: {
  setSelectedRaceId: any;
  selectedRaceId: any;
}) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { raceListForRegistration, raceListForRegistrationStatus } =
    useSelector((state: any) => state.raceRegistrations);

  const rowClassName = (record: any) => {
    if (record?.Category === 1) {
      return "sheikh-race-row";
    }
    if (record.Id == selectedRaceId) {
      return "selected-race-row";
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
          dataSource={raceListForRegistration}
          scroll={{ x: 1000 }}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={false}
          rowClassName={rowClassName}
          onRow={(record: any, rowIndex: number) => {
            return {
              onClick: (event: any) => {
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
