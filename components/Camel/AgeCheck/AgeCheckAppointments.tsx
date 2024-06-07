import React, { Fragment, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../CustomCard";
import { useTranslation } from "react-i18next";
import CardTitle from "../../CustomCard/CardTitle";
import { useRouter } from "next/router";
import {
  camelAgeBreedCheckAppointmentsAdditionalColumns,
  camelAgeBreedCheckAppointmentsColumns,
} from "../../../lib/columns";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Buttons from "../../Buttons";
import {
  formModalToggler,
  formModalTwoToggler,
} from "../../../store/slices/commonSlice";
import AgeCheckAppointmentFormModal from "./AgeCheckAppointmentFormModal";
import {
  cancelAgeBreedCheckAppointment,
  getAgeBreedCheckAppointments,
} from "../../../store/slices/ageBreedCheckSlice";
import { date } from "yup";
import AgeCheckAppointmentAttendanceMarkFormModal from "./AgeCheckAppointmentAttendanceMarkFormModal";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";

function AgeCheckAppointments() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const {
    ageBreedCheckAppointments,
    ageBreedCheckAppointmentsFetchingStatus,
    ageBreedCheckDetails,
  } = useSelector((state: any) => state.ageBreedCheck);

  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);

  const cancelAgeCheckAppointment = async (id: any, CheckId: any) => {
    await dispatch(cancelAgeBreedCheckAppointment({ Id: id }) as any);
    dispatch(
      getAgeBreedCheckAppointments({
        checkId: CheckId,
      }) as any
    );
  };

  const markAttendance = (id: any) => {
    dispatch(formModalTwoToggler(true));
    setSelectedAppointmentId(id);
  };

  const [columns, setColumns] = useState(
    camelAgeBreedCheckAppointmentsColumns(
      t,
      router?.locale,
      cancelAgeCheckAppointment,
      markAttendance
    )
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = ageBreedCheckAppointments.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          const title = _.capitalize(column.title);
          acc[title] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(filteredData, `AgeCheckAppointments_${date}`, `Sheet`);
  };

  return (
    <Fragment>
      <Card
        title={
          <CardTitle
            title={t("common:age_check_appointments_card_title")}
            subTitle={`${t("common:age_check_appointments_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={camelAgeBreedCheckAppointmentsAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={
              useCreateEditDeleteAccess(
                _.join(_.slice(_.split(router.pathname, "/"), 1, 3), "/"),
                "Create"
              ) &&
              (ageBreedCheckDetails?.Status === 1 ||
                ageBreedCheckDetails?.Status === 2) &&
              ageBreedCheckDetails?.IsAppointmentRequired ? (
                <Buttons.Button
                  onClick={() => {
                    dispatch(formModalToggler(true));
                  }}>
                  {t("common:btn_text_new_appointment")}
                </Buttons.Button>
              ) : null
            }
          />
        }>
        {ageBreedCheckAppointmentsFetchingStatus === "loading" ? (
          <TableLoader />
        ) : ageBreedCheckAppointments?.length < 1 ? (
          <NotFound description={t("common:no_age_check_appointments")} />
        ) : (
          <Table
            columns={columns}
            dataSource={ageBreedCheckAppointments}
            scroll={{ x: 1000 }}
            // currentPage={currentPage}
            // onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={false}
          />
        )}
      </Card>
      <AgeCheckAppointmentFormModal />
      <AgeCheckAppointmentAttendanceMarkFormModal
        selectedAppointmentId={selectedAppointmentId}
      />
    </Fragment>
  );
}

export default AgeCheckAppointments;
