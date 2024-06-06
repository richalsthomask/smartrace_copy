import { useRouter } from "next/router";
import React, { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import CardTitle from "../../../CustomCard/CardTitle";
import Card from "../../../../components/CustomCard";
import { TableLoader } from "../../../Loaders";
import NotFound from "../../../NotFound";
import Table from "../../../../components/CustomTable";
import { fineDetailAppointmentColumns } from "../../../../lib/columns";
import Buttons from "../../../Buttons";
import {
  formModalToggler,
  getLocalizedStringByCode,
} from "../../../../store/slices/commonSlice";
import FineAppointmentFormModal from "./FineAppointmentFormModal";
import {
  deleteFineAppointments,
  getFineDetailById,
} from "../../../../store/slices/fineSlice";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";
import PopConfirmModal from "../../../PopConfirmModal";
import useCreateEditDeleteAccess from "../../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";

function Appointments() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale, query, pathname } = useRouter();

  const [
    confirmDeleteAppointmentModalVisible,
    setConfirmDeleteAppointmentModalVisible,
  ] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);

  const { fineSummaryDetails, fineSummaryDetailsStatus } = useSelector(
    (state: any) => state.fine
  );
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const handleAppointmentDelete = async (appointment: any) => {
    setConfirmDeleteAppointmentModalVisible(true);
    setRecordToDelete(appointment?.Id);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_FND_CNF_DELETE_APNTMNT",
      }) as any
    );
  };

  const handleConfirmAppointmentDelete = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      deleteFineAppointments({ Id: recordToDelete }) as any
    );
    if (deleteFineAppointments.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:fine_detail_fine_appointment_delete_success"),
          type: "success",
        })
      );
      dispatch(
        getFineDetailById({
          fineId: query?.FineId,
        }) as any
      );
    }
    setBtnLoading(false);
    setRecordToDelete(null);
    setConfirmDeleteAppointmentModalVisible(false);
  };

  return (
    <Fragment>
      <Card
        title={
          <CardTitle
            title={t("common:fine_detail_appointments_card_title")}
            subTitle={false}
          />
        }
        extra={
          useCreateEditDeleteAccess(
            _.join(_.slice(_.split(pathname, "/"), 1, 3), "/"),
            "Edit"
          ) ? (
            <Buttons.Button
              onClick={() => {
                dispatch(formModalToggler(true));
              }}>
              {t("common:btn_text_new_appointment")}
            </Buttons.Button>
          ) : null
        }>
        {fineSummaryDetailsStatus === "loading" ? (
          <TableLoader />
        ) : fineSummaryDetails?.Appointments?.length < 1 ? (
          <NotFound description={t("common:no_appointments")} />
        ) : (
          <Table
            columns={fineDetailAppointmentColumns(
              t,
              locale,
              pathname,
              handleAppointmentDelete
            )}
            dataSource={fineSummaryDetails?.Appointments}
            scroll={{ x: 1000 }}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={false}
          />
        )}
      </Card>
      <FineAppointmentFormModal />
      <PopConfirmModal
        open={confirmDeleteAppointmentModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmDeleteAppointmentModalVisible}
        onClick={() => {
          handleConfirmAppointmentDelete();
        }}
        message={localizedStringByCode || t("common:rounds_close_confirm_text")}
      />
    </Fragment>
  );
}

export default Appointments;
