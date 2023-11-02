import moment from "moment";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  getRoundByRace,
  getRoundByRoundId,
} from "../../../store/slices/eventsSlice";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Buttons from "../../Buttons";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import { roundsAdditionalColumns, roundsColumns } from "../../../lib/columns";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";

function RoundsContent({
  currentPage,
  setCurrentPage,
  selectedRace,
}: {
  currentPage: number;
  setCurrentPage: any;
  selectedRace: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleEditRound = (round: any) => {
    dispatch(formModalThreeToggler(true));
    dispatch(
      getRoundByRoundId({
        roundId: round?.IdLong,
      }) as any
    );
  };

  const [columns, setColumns] = useState(
    roundsColumns(t, router?.locale, handleEditRound)
  );

  const { rounds, roundsStatus, TotalRecords } = useSelector(
    (state: any) => state.events
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = rounds.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Race-Management-${date}`,
      `Round-List-${date}`
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API

    dispatch(
      getRoundByRace({
        beginIndex: beginIndex,
        endIndex: endIndex,
        raceId: selectedRace?.Id,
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

  return (
    <Card
      title={
        <CardTitle title={t("common:rounds_card_title")} subTitle={false} />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={roundsAdditionalColumns(t, router?.locale)}
          additionalButtons={
            <Buttons.Button
              onClick={() => {
                dispatch(formModalThreeToggler(true));
              }}
            >
              {t("common:btn_text_new_round")}
            </Buttons.Button>
          }
        />
      }
    >
      {roundsStatus === "loading" ? (
        <TableLoader />
      ) : rounds?.length < 1 ? (
        <NotFound description={t("common:no_rounds")} />
      ) : (
        <Table
          columns={columns}
          dataSource={rounds}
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

export default RoundsContent;
