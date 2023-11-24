import { useRouter } from "next/router";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { newRegistrarionCamelColumns } from "../../../lib/columns";
import {
  getCamelListForRegistration,
  registerRace,
  unRegisterRace,
} from "../../../store/slices/raceRegistrationSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function CamelsList({ selectedRoundId }: { selectedRoundId: any }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { camelListForRegistrationStatus, camelListForRegistration } =
    useSelector((state: any) => state.raceRegistrations);

  const handleRaceRegistration = async (camel: any) => {
    const resultAction = await dispatch(
      registerRace({ camelId: camel?.Id, roundId: 38519 }) as any
    );
    if (registerRace.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:race_registration_successfully"),
          type: "success",
        })
      );
      dispatch(
        getCamelListForRegistration({
          participantId: 3671,
          roundId: selectedRoundId,
          asTrainer: "False",
        }) as any
      );
    }
  };

  const handleRaceUnRegistration = async (camel: any) => {
    const resultAction = await dispatch(
      unRegisterRace({ camelId: camel?.Id, roundId: 38519 }) as any
    );
    if (unRegisterRace.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:race_registration_successfully"),
          type: "success",
        })
      );
      dispatch(
        getCamelListForRegistration({
          participantId: 3671,
          roundId: selectedRoundId,
          asTrainer: "False",
        }) as any
      );
    }
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:new_registration_camels_card_title")}
          subTitle={false}
        />
      }
    >
      {camelListForRegistrationStatus === "loading" ? (
        <TableLoader />
      ) : camelListForRegistration?.length < 1 ? (
        <NotFound description={t("common:no_camels_for_registration")} />
      ) : (
        <Table
          columns={newRegistrarionCamelColumns(
            t,
            router?.locale,
            handleRaceRegistration,
            handleRaceUnRegistration
          )}
          dataSource={camelListForRegistration}
          scroll={{ x: 1000 }}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={false}
        />
      )}
    </Card>
  );
}

export default CamelsList;
