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
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";

function RaceRegistrationList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  selectedRoundId,
  selectedRaceId,
  selectedEventId,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  selectedRoundId: any;
  selectedRaceId: any;
  selectedEventId: any;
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
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = raceRegistrations.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `RaceRegistrations_${date}`, `Sheet`);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
  };

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      fetchData();
    }
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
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
            useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Create"
            ) &&
            selectedRoundId &&
            selectedEventId &&
            selectedRaceId ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalToggler(true));
                }}>
                {t("common:btn_text_quick_registration")}
              </Buttons.Button>
            ) : null
          }
        />
      }>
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
