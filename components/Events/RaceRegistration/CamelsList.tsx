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
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { Space } from "antd";
import Tooltip from "../../CustomTooltip";
import Icons from "../../Icons";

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
      <DevExpressTable
        data={camelListForRegistration}
        loading={camelListForRegistrationStatus === "loading"}
        emptyTableMessage={t("common:no_camels_for_registration")}
        tableTitle={t("common:new_registration_camels_card_title")}
        tableSubTitle={false}
        enableButtons={false}
        keyExpr="Camel.MicrochipNumber"
        defaultPageSize={5}
        columns={[
          {
            label: t("common:self_training__table_column_camel_name"),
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
            label: t("common:search_camels_table_column_trainer"),
            value:
              router?.locale === "ar"
                ? "Camel.TrainerNameA"
                : "Camel.TrainerNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Camel?.TrainerNameE ||
                  cellData?.data?.Camel?.TrainerNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_microchip_number"),
            value: "Camel.MicrochipNumber",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || "-"}</TableGreyText>
            ),
          },
          {
            label: t("common:search_camels_table_column_gender"),
            value: "Camel.GenderName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:races_table_column_age"),
            value: "Camel.AgeName",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || "-"}</TableGreyText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_CamelCategoryName"),
            value: "Camel.CamelCategoryName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: "",
            value: "action",
            alignment: "center",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space size="small" style={{ height: "25.5px" }}>
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Create"
                ) && cellData?.data?.HasRegistrationAllowed ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_register")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleRaceRegistration(cellData?.data?.Camel);
                      }}
                    >
                      <Icons.SuccessFilled />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {cellData?.data?.IsForbidden ? (
                  <Tooltip
                    placement="top"
                    title={cellData?.data?.ForbiddenMessage}
                  >
                    <Icons.ForbiddenCircle />
                  </Tooltip>
                ) : null}
                {cellData?.data?.IsLocked ? (
                  <Tooltip placement="top" title={cellData?.data?.LockMessage}>
                    <Icons.LockLinear />
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Create"
                ) && cellData?.data?.HasUnRegistrationAllowed ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_un_register")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleRaceUnRegistration(cellData?.data?.Camel);
                      }}
                    >
                      <Icons.CloseFilled />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
              </Space>
            ),
          },
        ]}
      />
      {/* <Card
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
      </Card> */}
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
