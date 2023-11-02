import React, { useEffect, useState } from "react";
import { racesAdditionalColumns, racesColumns } from "../../../lib/columns";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  getRaceByEvent,
  getRaceByRaceId,
  resetRaceDetail,
} from "../../../store/slices/eventsSlice";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Buttons from "../../Buttons";
import NotFound from "../../NotFound";
import { TableLoader } from "../../Loaders";
import Table from "../../../components/CustomTable";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";

function RacesContent({
  currentPage,
  setCurrentPage,
  setIsRoundTabActive,
  setSelectedRace,
  selectedEvent,
}: {
  currentPage: number;
  setCurrentPage: any;
  setIsRoundTabActive: any;
  setSelectedRace: any;
  selectedEvent: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleRaceNameClick = (race: any) => {
    setIsRoundTabActive(true);
    setSelectedRace(race);
  };

  const handleEditRace = (race: any) => {
    dispatch(formModalTwoToggler(true));
    dispatch(
      getRaceByRaceId({
        raceId: race?.Id,
      }) as any
    );
  };

  const [columns, setColumns] = useState(
    racesColumns(t, router?.locale, handleRaceNameClick, handleEditRace)
  );

  const { races, racesStatus, TotalRecords } = useSelector(
    (state: any) => state.events
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = races.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Race-Management-${date}`,
      `Race-List-${date}`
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
      getRaceByEvent({
        beginIndex: beginIndex,
        endIndex: endIndex,
        eventId: selectedEvent?.Id,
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
        <CardTitle title={t("common:races_card_title")} subTitle={false} />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={racesAdditionalColumns(t, router?.locale)}
          additionalButtons={
            <Buttons.Button
              onClick={() => {
                dispatch(formModalTwoToggler(true));
                dispatch(resetRaceDetail());
              }}
            >
              {t("common:btn_text_new_race")}
            </Buttons.Button>
          }
        />
      }
    >
      {racesStatus === "loading" ? (
        <TableLoader />
      ) : races?.length < 1 ? (
        <NotFound description={t("common:no_races")} />
      ) : (
        <Table
          columns={columns}
          dataSource={races}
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

export default RacesContent;
