import React, { useEffect, useState } from "react";
import { TableLoader } from "../../Loaders";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  deleteResult,
  getResultList,
} from "../../../store/slices/raceResultSlice";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import NotFound from "../../NotFound";
import ExtraContent from "../../Camel/ExtraContent";
import CardTitle from "../../CustomCard/CardTitle";
import {
  raceResultAdditionalColumns,
  raceResultColumns,
} from "../../../lib/columns";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  formModalToggler,
  formModalTwoToggler,
} from "../../../store/slices/commonSlice";
import _ from "lodash";
import Buttons from "../../Buttons";

function RaceResultList({
  currentPage,
  setCurrentPage,
  setSelectedRaceResult,
}: {
  currentPage: number;
  setCurrentPage: any;
  setSelectedRaceResult: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleDeleteRaceResult = async (result: any) => {
    console.log("result", result);
    const resultAction = await dispatch(
      deleteResult({ Id: result?.Id }) as any
    );
    if (deleteResult.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:races_result_delete_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleUpdateResult = async (result: any) => {
    setSelectedRaceResult(result);
    dispatch(formModalToggler(true));
  };

  const [columns, setColumns] = useState(
    raceResultColumns(
      t,
      router?.locale,
      handleDeleteRaceResult,
      handleUpdateResult
    )
  );

  const { raceResults, raceResultsStatus, TotalRecords, filters } = useSelector(
    (state: any) => state.raceResult
  );
  console.log("raceResults", raceResults);
  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = raceResults.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Result-Management-${date}`,
      `Race-Result-List-${date}`
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };
  console.log("filters", filters);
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
      getResultList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        ...filters,
      }) as any
    );
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: ITEMS_PER_PAGE,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
  };
  console.log("raceResults", raceResults);
  return (
    <Card
      title={
        <CardTitle
          title={t("common:race_results_card_title")}
          subTitle={false}
        />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={raceResultAdditionalColumns(t, router?.locale)}
          additionalButtons={
            raceResults?.length > 0 ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalTwoToggler(true));
                }}
              >
                {t("common:btn_text_swap_registration")}
              </Buttons.Button>
            ) : (
              false
            )
          }
        />
      }
    >
      {raceResultsStatus === "loading" ? (
        <TableLoader />
      ) : raceResults?.length < 1 ? (
        <NotFound description={t("common:no_race_results")} />
      ) : (
        <Table
          columns={columns}
          dataSource={raceResults}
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

export default RaceResultList;
