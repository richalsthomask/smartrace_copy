import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  cancelledRaceRegistrationAdditionalColumns,
  cancelledRaceRegistrationColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import Table from "../../../components/CustomTable";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { getCancelledRaceRegistrations } from "../../../store/slices/raceRegistrationSlice";
import _ from "lodash";

function CancelledRaceRegistrationList({
  currentPage,
  setCurrentPage,
}: {
  currentPage: number;
  setCurrentPage: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    cancelledRaceRegistrations,
    cancelledRaceRegistrationsStatus,
    TotalRecords,
    filters,
  } = useSelector((state: any) => state.raceRegistrations);

  const [columns, setColumns] = useState(
    cancelledRaceRegistrationColumns(t, router?.locale)
  );

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = cancelledRaceRegistrations.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          acc[dataIndex] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(
      filteredData,
      `Race-Management-${date}`,
      `Cancelled-Race-Registrations-${date}`
    );
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: ITEMS_PER_PAGE,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
  };

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      fetchData();
    }
  }, [currentPage]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API

    dispatch(
      getCancelledRaceRegistrations({
        ...filters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:cancelled_race_registrations_card_title")}
          subTitle={false}
        />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={cancelledRaceRegistrationAdditionalColumns(
            t,
            router?.locale
          )}
          additionalButtons={false}
        />
      }
    >
      {cancelledRaceRegistrationsStatus === "loading" ? (
        <TableLoader />
      ) : cancelledRaceRegistrations?.length < 1 ? (
        <NotFound description={t("common:no_cancelled_race_registrations")} />
      ) : (
        <Table
          columns={columns}
          dataSource={cancelledRaceRegistrations}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={paginationConfig}
        />
      )}
    </Card>
  );
}

export default CancelledRaceRegistrationList;
