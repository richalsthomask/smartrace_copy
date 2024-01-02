import React, { Fragment } from "react";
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
import { formModalTwoToggler } from "../../../../store/slices/commonSlice";
import FinePaymentFormModal from "./FinePaymentFormModal";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";
import {
  deleteFinePayments,
  getFineDetailById,
} from "../../../../store/slices/fineSlice";
import { Space } from "antd";

function PaymentDetails() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale, query } = useRouter();

  const { fineSummaryDetails, fineSummaryDetailsStatus } = useSelector(
    (state: any) => state.fine
  );

  const handlePaymentDelete = async (payment: any) => {
    const resultAction = await dispatch(
      deleteFinePayments({ Id: payment?.Id }) as any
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
            <Buttons.Button onClick={() => {}} filled={false}>
              {t("common:btn_text_new_attachment")}
            </Buttons.Button>
            <Buttons.Button
              onClick={() => {
                dispatch(formModalTwoToggler(true));
              }}
            >
              {t("common:btn_text_new_fine_payment")}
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
    </Fragment>
  );
}

export default PaymentDetails;
