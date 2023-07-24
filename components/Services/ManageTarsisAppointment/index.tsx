import _ from "lodash";
import moment from "moment";
import Buttons from "../../Buttons";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import CountContent from "../CountContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import { ExtraContentContainer } from "../style";
import ExtraContent from "../../Camel/ExtraContent";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import React, { Fragment, useEffect, useState } from "react";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { getTarsisList } from "../../../store/slices/tarsisAppointmentSlice";
import {
  tarsisAppointmensAdditionalColumns,
  tarsisAppointmensColumns,
} from "../../../lib/columns";
import {
  formModalThreeToggler,
  formModalToggler,
} from "../../../store/slices/commonSlice";
import ManageScheduleModal from "./ManageScheduleModal";
import ScheduleFormModal from "./ScheduleFormModal";
import UpdateLocationFormModal from "./UpdateLocationFormModal";

function ManageTarsisAppointment() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [countItems, setCountItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [tableLoading, setTableLoading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [columns, setColumns] = useState(
    tarsisAppointmensColumns(t, router?.locale)
  );
  const [selectedTarsisStatusName, setSelectedTarsisStatusName] =
    useState("Pending");
  const [filteredTarsisAppointments, setFilteredTarsisAppointments] = useState<
    any[] | []
  >([]);
  const [paginatedTarsisAppointments, setPaginatedTarsisAppointments] =
    useState<any[] | []>([]);
  const [groupedTarsisAppointment, setGroupedTarsisAppointment] = useState<
    null | any
  >();

  const { tarsisAppointments, fetchingStatus, TotalRecords } = useSelector(
    (state: any) => state.tarsisAppointment
  );
  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (
      tarsisAppointments &&
      tarsisAppointments?.length > 0 &&
      fetchingStatus === "succeeded"
    ) {
      const grouped = _.groupBy(tarsisAppointments, "TarseesStatusName");
      setGroupedTarsisAppointment(grouped);
      if (grouped) {
        let countItemsTemp: any = [];
        _.forEach(grouped, (item, index) => {
          console.log("\nitem", item, "\nindex", index);
          const temp = {
            label: index,
            count: item?.length,
          };
          countItemsTemp.push(temp);
        });
        setCountItems(countItemsTemp);
        setFilteredTarsisAppointments(grouped[selectedTarsisStatusName]);
        const paginatedAppointments = grouped[selectedTarsisStatusName].slice(
          0,
          10
        );
        setPaginatedTarsisAppointments(paginatedAppointments);
        setTotalRecords(grouped[selectedTarsisStatusName].length);
      }
    }
  }, [tarsisAppointments, fetchingStatus, selectedTarsisStatusName]);

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    console.log("pagination", pagination);
    setTableLoading(true);
    setCurrentPage(pagination);
  };

  useEffect(() => {
    if (groupedTarsisAppointment) {
      setFilteredTarsisAppointments(
        groupedTarsisAppointment[selectedTarsisStatusName]
      );
      setTotalRecords(
        groupedTarsisAppointment[selectedTarsisStatusName].length
      );
      setTableLoading(false);
    }
  }, [selectedTarsisStatusName, groupedTarsisAppointment]);

  useEffect(() => {
    if (filteredTarsisAppointments?.length > 0) {
      // Calculate the beginIndex and endIndex based on the current page and pageSize
      const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
      const endIndex = currentPage * ITEMS_PER_PAGE;
      console.log("currentPage", currentPage);
      // Slice the data to get the current page's appointments
      const paginatedAppointments = filteredTarsisAppointments.slice(
        beginIndex,
        endIndex
      );
      console.log("beginIndex", beginIndex);
      console.log("endIndex", endIndex);
      console.log("paginatedAppointments", paginatedAppointments);
      setPaginatedTarsisAppointments(paginatedAppointments);
      setTableLoading(false);
    }
  }, [currentPage]);

  console.log("currentPage outside", currentPage);
  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getTarsisList({
        beginIndex: beginIndex,
        endIndex: 1000,
      }) as any
    );
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = paginatedTarsisAppointments.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          acc[dataIndex] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(
      filteredData,
      `Services-Tarsees-Appointments-${date}`,
      `Tarsees-Appointments-${date}`
    );
  };

  return (
    <Fragment>
      <CountContent
        items={countItems}
        setTableLoading={setTableLoading}
        selectedTarsisStatusName={selectedTarsisStatusName}
        setSelectedTarsisStatusName={setSelectedTarsisStatusName}
      />
      <ExtraContentContainer>
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={tarsisAppointmensAdditionalColumns(
            t,
            router?.locale
          )}
          additionalButtons={
            <Fragment>
              <Buttons.Button
                filled={false}
                onClick={() => dispatch(formModalToggler(true))}
              >
                {t("common:btn_text_manage_schedule")}
              </Buttons.Button>

              <Buttons.Button
                filled={false}
                onClick={() => dispatch(formModalThreeToggler(true))}
              >
                {t("common:btn_text_update_location")}
              </Buttons.Button>
            </Fragment>
          }
        />
      </ExtraContentContainer>
      {fetchingStatus === "loading" || tableLoading ? (
        <TableLoader />
      ) : filteredTarsisAppointments?.length < 1 ? (
        <NotFound description={t("common:no_tarsis_appointments")} />
      ) : (
        <Table
          columns={columns}
          scroll={{ x: 1000 }}
          pagination={{
            current: currentPage,
            pageSize: ITEMS_PER_PAGE,
            total: totalRecords,
            onChange: handleTableChange,
            showSizeChanger: false,
          }}
          rowKey={(row: any) =>
            row.Id +
            "-" +
            row.AppointmentReference +
            "-" +
            row.Participant.DisplayParticipantNumber
          }
          dataSource={paginatedTarsisAppointments}
        />
      )}
      <ManageScheduleModal />
      <ScheduleFormModal />
      <UpdateLocationFormModal />
    </Fragment>
  );
}

export default ManageTarsisAppointment;
