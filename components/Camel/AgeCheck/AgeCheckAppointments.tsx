import React, { useState } from "react";
import { useSelector } from "react-redux";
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

function AgeCheckAppointments() {
  const { t } = useTranslation();
  const router = useRouter();

  const { ageBreedCheckAppointments, ageBreedCheckAppointmentsFetchingStatus } =
    useSelector((state: any) => state.ageBreedCheck);

  const [columns, setColumns] = useState(
    camelAgeBreedCheckAppointmentsColumns(t, router?.locale)
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = ageBreedCheckAppointments.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          acc[dataIndex] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(
      filteredData,
      `Camel-Age-Check-Appointments-${date}`,
      `Age-Check-Appointments-${date}`
    );
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:age_check_card_title")}
          subTitle={`${t("common:age_check_card_sub_title")}`}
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
          additionalButtons={false}
        />
      }
    >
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
  );
}

export default AgeCheckAppointments;
