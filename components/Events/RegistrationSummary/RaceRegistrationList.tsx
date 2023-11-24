import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  raceRegistrationAdditionalColumns,
  raceRegistrationColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../../components/CustomTable";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import Buttons from "../../Buttons";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { getRaceRegistrationList } from "../../../store/slices/raceRegistrationSlice";
import _ from "lodash";

function RaceRegistrationList({
  currentPage,
  setCurrentPage,
  selectedRoundId,
}: {
  currentPage: number;
  setCurrentPage: any;
  selectedRoundId: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { raceRegistrations, fetchingStatus, TotalRecords, filters } =
    useSelector((state: any) => state.raceRegistrations);

  const [columns, setColumns] = useState(
    raceRegistrationColumns(t, router?.locale)
  );

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = raceRegistrations.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Race-Management-${date}`,
      `Race-Registrations-${date}`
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
      getRaceRegistrationList({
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
          title={t("common:race_registrations_card_title")}
          subTitle={false}
        />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={raceRegistrationAdditionalColumns(
            t,
            router?.locale
          )}
          additionalButtons={
            selectedRoundId ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalToggler(true));
                }}
              >
                {t("common:btn_text_quick_registration")}
              </Buttons.Button>
            ) : null
          }
        />
      }
    >
      {fetchingStatus === "loading" ? (
        <TableLoader />
      ) : raceRegistrations?.length < 1 ? (
        <NotFound description={t("common:no_race_registrations")} />
      ) : (
        <Table
          columns={columns}
          dataSource={raceRegistrations}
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

export default RaceRegistrationList;
