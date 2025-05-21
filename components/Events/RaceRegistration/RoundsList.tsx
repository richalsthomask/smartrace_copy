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
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText } from "../../Titles";
import { No, Yes } from "../../Statuses";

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
      <DevExpressTable
        data={roundListForRegistration?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            IsSelfTrainedLabel: val.IsSelfTrained
              ? t("statuses_text_yes")
              : t("statuses_text_no"),
            IsLocalCamelLabel: val.IsLocalCamel
              ? t("statuses_text_yes")
              : t("statuses_text_no"),
          })
        )}
        loading={roundListForRegistrationStatus === "loading"}
        emptyTableMessage={t("common:no_rounds_for_registration")}
        tableTitle={t("common:new_registration_rounds_card_title")}
        tableSubTitle={false}
        enableButtons={false}
        defaultPageSize={5}
        onRowClick={(record: any, rowIndex: number) => {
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
        }}
        columns={[
          {
            label: t("common:trophy_qualification_table_column_Round"),
            value: router?.locale === "ar" ? "RoundNameA" : "RoundNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RoundNameE ||
                  cellData?.data?.RoundNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_category"),
            value: "CategoryName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_gender"),
            value: "GenderName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:rounds_table_column_IsSelfTrained"),
            value: "IsSelfTrainedLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsSelfTrained ? <Yes /> : <No />,
          },
          {
            label: t("common:rounds_table_column_IsLocalCamel"),
            value: "IsLocalCamelLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsLocalCamel ? <Yes /> : <No />,
          },
          {
            label: t("common:events_table_column_TotalNumberOfRegistration"),
            value: "TotalNumberOfRegistration",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "0"}
              </TableBlackText>
            ),
          },
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:new_registration_rounds_card_title")}
            subTitle={false}
          />
        }
      >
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
      </Card> */}
    </Fragment>
  );
}

export default RoundsList;
