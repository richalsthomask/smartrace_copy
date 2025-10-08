import React, { Fragment, useState } from "react";
import Card from "../../../../components/CustomCard";
import CardTitle from "../../../CustomCard/CardTitle";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { TableLoader } from "../../../Loaders";
import NotFound from "../../../NotFound";
import Table from "../../../../components/CustomTable";
import { fineDetailPaymentDetailsColumns } from "../../../../lib/columns";
import Buttons from "../../../Buttons";
import {
  formModalTwoToggler,
  getLocalizedStringByCode,
} from "../../../../store/slices/commonSlice";
import FinePaymentFormModal from "./FinePaymentFormModal";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";
import {
  deleteFinePayments,
  getFineDetailById,
} from "../../../../store/slices/fineSlice";
import { Space } from "antd";
import useCreateEditDeleteAccess from "../../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";
import PopConfirmModal from "../../../PopConfirmModal";

function PaymentDetails() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale, query, pathname } = useRouter();

  const [
    confirmDeletePaymentModalVisible,
    setConfirmDeletePaymentModalVisible,
  ] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);

  const { fineSummaryDetails, fineSummaryDetailsStatus } = useSelector(
    (state: any) => state.fine
  );
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const handlePaymentDelete = async (payment: any) => {
    setConfirmDeletePaymentModalVisible(true);
    setRecordToDelete(payment?.Id);
    await dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_FND_CNF_DELETE_PAYMENT",
      }) as any
    );
  };

  const handleConfirmPaymentDelete = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      deleteFinePayments({ Id: recordToDelete }) as any
    );
    if (deleteFinePayments.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:fine_detail_fine_payment_delete_success"),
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
    setConfirmDeletePaymentModalVisible(false);
  };

  return (
    <Fragment>
      <Card
        title={
          <CardTitle
            title={t("common:fine_detail_payment_details_card_title")}
            subTitle={false}
          />
        }
        extra={
          <Space>
            {fineSummaryDetails?.PaymentDetails?.length > 0 ? (
              <Buttons.Button onClick={() => {}} filled={false}>
                {t("common:btn_text_payment_voucher")}
              </Buttons.Button>
            ) : null}
            <Buttons.Button onClick={() => {}} filled={false}>
              {t("common:btn_text_new_attachment")}
            </Buttons.Button>

            {useCreateEditDeleteAccess(
              _.join(_.slice(_.split(pathname, "/"), 1, 3), "/"),
              "Edit"
            ) &&
            fineSummaryDetails?.FineAmount > fineSummaryDetails?.PaidAmount ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalTwoToggler(true));
                }}
              >
                {t("common:btn_text_new_fine_payment")}
              </Buttons.Button>
            ) : null}
            <Buttons.Button onClick={() => {}} filled={false}>
              {t("common:btn_text_generate_payment_link")}
            </Buttons.Button>
          </Space>
        }
      >
        {fineSummaryDetailsStatus === "loading" ? (
          <TableLoader />
        ) : fineSummaryDetails?.PaymentDetails?.length < 1 ? (
          <NotFound description={t("common:no_payment_details")} />
        ) : (
          <Table
            columns={fineDetailPaymentDetailsColumns(
              t,
              locale,
              pathname,
              handlePaymentDelete
            )}
            dataSource={fineSummaryDetails?.PaymentDetails}
            scroll={{ x: 1000 }}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={false}
          />
        )}
      </Card>
      <FinePaymentFormModal />
      <PopConfirmModal
        open={confirmDeletePaymentModalVisible}
        loading={localizedStringByCodeStatus === "loading"}
        btnLoading={btnLoading}
        setOpen={setConfirmDeletePaymentModalVisible}
        onClick={() => {
          handleConfirmPaymentDelete();
        }}
        message={
          localizedStringByCode ||
          t("common:fine_detail_fine_appointment_delete_confirm_text")
        }
      />
    </Fragment>
  );
}

export default PaymentDetails;
