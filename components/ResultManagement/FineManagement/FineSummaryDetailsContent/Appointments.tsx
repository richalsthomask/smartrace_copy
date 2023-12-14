import { useRouter } from "next/router";
import React, { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import CardTitle from "../../../CustomCard/CardTitle";
import Card from "../../../../components/CustomCard";
import { TableLoader } from "../../../Loaders";
import NotFound from "../../../NotFound";
import Table from "../../../../components/CustomTable";
import { fineDetailAppointmentColumns } from "../../../../lib/columns";
import Buttons from "../../../Buttons";
import { formModalToggler } from "../../../../store/slices/commonSlice";
import FineAppointmentFormModal from "./FineAppointmentFormModal";

function Appointments() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale, back } = useRouter();

  const { fineSummaryDetails, fineSummaryDetailStatus } = useSelector(
    (state: any) => state.fine
  );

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
          <Buttons.Button
            onClick={() => {
              dispatch(formModalToggler(true));
            }}
          >
            {t("common:btn_text_new_appointment")}
          </Buttons.Button>
        }
      >
        {fineSummaryDetailStatus === "loading" ? (
          <TableLoader />
        ) : fineSummaryDetails?.Appointments?.length < 1 ? (
          <NotFound description={t("common:no_appointments")} />
        ) : (
          <Table
            columns={fineDetailAppointmentColumns(t, locale)}
            dataSource={fineSummaryDetails?.Appointments}
            scroll={{ x: 1000 }}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={false}
          />
        )}
      </Card>
      <FineAppointmentFormModal />
    </Fragment>
  );
}

export default Appointments;
