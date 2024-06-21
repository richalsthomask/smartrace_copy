import { useRouter } from "next/router";
import React, { Fragment, useState } from "react";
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
  registerCamel,
  unRegisterCamel,
} from "../../../store/slices/raceRegistrationSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { getLocalizedStringByCode } from "../../../store/slices/commonSlice";
import ExtraContent from "../../Camel/ExtraContent";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";
import Buttons from "../../Buttons";
import { ButtonContainer } from "../../Services/style";
import PopConfirmModal from "../../PopConfirmModal";

function CamelsList({
  selectedRoundId,
  selectedParticipantId,
  isTrainer,
}: {
  selectedRoundId: any;
  selectedParticipantId: any;
  isTrainer: boolean;
}) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [
    confirmRaceRegistrationModalVisible,
    setConfirmRaceRegistrationModalVisible,
  ] = useState(false);
  const [
    confirmRaceUnRegistrationModalVisible,
    setConfirmRaceUnRegistrationModalVisible,
  ] = useState(false);

  const { camelListForRegistrationStatus, camelListForRegistration } =
    useSelector((state: any) => state.raceRegistrations);

  const handleRaceRegistration = async (camel: any) => {
    setConfirmRaceRegistrationModalVisible(true);
    setRecordToDelete(camel?.Id);
  };

  const handleConfirmRaceRegistration = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      registerCamel({
        camelId: recordToDelete,
        roundId: selectedRoundId,
      }) as any
    );

    if (registerCamel.fulfilled.match(resultAction)) {
      const messageCode =
        resultAction?.payload?.data > 0
          ? "SMR_RCS_REG_MSG_REG_SUCCESS"
          : "SMR_RCS_REG_MSG_REG_FAILED";

      const message = await dispatch(
        getLocalizedStringByCode({ resourceCode: messageCode }) as any
      );
      dispatch(
        createNotification({
          message:
            message?.payload?.data ||
            t("common:race_registration_successfully"),
          type:
            messageCode === "SMR_RCS_REG_MSG_REG_SUCCESS" ? "success" : "error",
        })
      );
      dispatch(
        getCamelListForRegistration({
          participantId: selectedParticipantId,
          roundId: selectedRoundId,
          asTrainer: isTrainer ? "True" : "False",
        }) as any
      );
      setConfirmRaceRegistrationModalVisible(false);
      setBtnLoading(false);
    }
  };

  const handleRaceUnRegistration = async (camel: any) => {
    setConfirmRaceUnRegistrationModalVisible(true);
    setRecordToDelete(camel?.Id);
  };

  const handleConfirmRaceUnRegistration = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      unRegisterCamel({
        camelId: recordToDelete,
        roundId: selectedRoundId,
      }) as any
    );
    if (unRegisterCamel.fulfilled.match(resultAction)) {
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
      dispatch(
        getCamelListForRegistration({
          participantId: selectedParticipantId,
          roundId: selectedRoundId,
          asTrainer: isTrainer ? "True" : "False",
        }) as any
      );
      setBtnLoading(false);
      setConfirmRaceUnRegistrationModalVisible(false);
    }
  };

  return (
    <Fragment>
      {useCreateEditDeleteAccess(_.trimStart(router.pathname, "/"), "Create") &&
      selectedParticipantId !== "" &&
      !_.isNull(selectedParticipantId) &&
      selectedRoundId !== "" &&
      !_.isNull(selectedRoundId) ? (
        <ButtonContainer>
          <Buttons.Button onClick={() => {}}>
            {t("common:btn_text_print_report")}
          </Buttons.Button>
        </ButtonContainer>
      ) : null}
      <Card
        title={
          <CardTitle
            title={t("common:new_registration_camels_card_title")}
            subTitle={false}
          />
        }>
        {camelListForRegistrationStatus === "loading" ? (
          <TableLoader />
        ) : camelListForRegistration?.length < 1 ? (
          <NotFound description={t("common:no_camels_for_registration")} />
        ) : (
          <Table
            columns={newRegistrarionCamelColumns(
              t,
              router?.locale,
              router?.pathname,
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
      <PopConfirmModal
        open={confirmRaceRegistrationModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmRaceRegistrationModalVisible}
        onClick={() => {
          handleConfirmRaceRegistration();
        }}
        message={t(
          "common:new_regisration_qualified_camel_register_confirm_text"
        )}
      />
      <PopConfirmModal
        open={confirmRaceUnRegistrationModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmRaceUnRegistrationModalVisible}
        onClick={() => {
          handleConfirmRaceUnRegistration();
        }}
        message={t(
          "common:new_regisration_qualified_camel_un_register_confirm_text"
        )}
      />
    </Fragment>
  );
}

export default CamelsList;
