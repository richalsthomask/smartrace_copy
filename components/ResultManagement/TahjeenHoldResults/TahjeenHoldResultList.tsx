import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";
import { useRouter } from "next/router";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import {
  tahjeenHoldResultResultAdditionalColumns,
  tahjeenHoldResultResultColumns,
} from "../../../lib/columns";

function TahjeenHoldResultList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  const { fetchingStatus, tahjeenHoldResultList, TotalRecords } = useSelector(
    (state: any) => state.tahjeenHoldResult
  );

  const [columns, setColumns] = useState(
    tahjeenHoldResultResultColumns(t, router?.locale, router?.pathname)
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = tahjeenHoldResultList.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          const title = _.capitalize(column.title);
          acc[title] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(filteredData, `TahjeenHoldResultList_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:tahjeen_hold_results_card_title")}
          subTitle={false}
        />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={tahjeenHoldResultResultAdditionalColumns(
            t,
            router?.locale
          )}
          additionalButtons={false}
        />
      }>
      {fetchingStatus === "loading" ? (
        <TableLoader />
      ) : tahjeenHoldResultList?.length < 1 ? (
        <NotFound description={t("common:no_tahjeen_hold_results")} />
      ) : (
        <Table
          columns={columns}
          dataSource={tahjeenHoldResultList}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { RegistrationId: any; RegistartionDetails: any }) =>
            row.RegistrationId ? row.RegistrationId : row.RegistartionDetails.Id
          }
          pagination={paginationConfig}
        />
      )}
    </Card>
  );
}

export default TahjeenHoldResultList;
