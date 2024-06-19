import { useRouter } from "next/router";
import React, { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { newRegistrarionRoundColumns } from "../../../lib/columns";
import { getCamelListForRegistration } from "../../../store/slices/raceRegistrationSlice";
import _ from "lodash";
import { ButtonContainer } from "../../Services/style";
import Buttons from "../../Buttons";

function RoundsList({
  setSelectedRoundId,
  selectedRoundId,
  selectedParticipantId,
  isTrainer,
}: {
  setSelectedRoundId: any;
  selectedRoundId: any;
  selectedParticipantId: any;
  isTrainer: boolean;
}) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { roundListForRegistration, roundListForRegistrationStatus } =
    useSelector((state: any) => state.raceRegistrations);

  const rowClassName = (record: any) => {
    if (record.IdLong == selectedRoundId) {
      return "selected-round-row";
    }
    if (record?.Race?.Category === 1) {
      return "sheikh-race-row";
    }
    if (record?.Race?.Category === 3) {
      if (!record?.PublicOnly) {
        return "mix-public-only-race-row";
      }
    }
  };

  return (
    <Fragment>
      {selectedParticipantId !== "" &&
      !_.isNull(selectedParticipantId) &&
      selectedRoundId !== "" &&
      !_.isNull(selectedRoundId) ? (
        <ButtonContainer>
          <div
            style={{
              height: "44px",
            }}
          />
        </ButtonContainer>
      ) : null}
      <Card
        title={
          <CardTitle
            title={t("common:new_registration_rounds_card_title")}
            subTitle={false}
          />
        }>
        {roundListForRegistrationStatus === "loading" ? (
          <TableLoader />
        ) : roundListForRegistration?.length < 1 ? (
          <NotFound description={t("common:no_rounds_for_registration")} />
        ) : (
          <Table
            columns={newRegistrarionRoundColumns(t, router?.locale)}
            dataSource={roundListForRegistration}
            scroll={{ x: 1000 }}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={false}
            rowClassName={rowClassName}
            onRow={(record: any, rowIndex: number) => {
              return {
                onClick: (event: any) => {
                  setSelectedRoundId(record?.IdLong);
                  if (
                    selectedParticipantId !== "" &&
                    !_.isNull(selectedParticipantId)
                  ) {
                    dispatch(
                      getCamelListForRegistration({
                        participantId: selectedParticipantId || "",
                        roundId: record?.IdLong,
                        asTrainer: isTrainer ? "True" : "False",
                      }) as any
                    );
                  }
                }, // click row
              };
            }}
          />
        )}
      </Card>
    </Fragment>
  );
}

export default RoundsList;
