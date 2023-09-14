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

function ManageTarsisAppointment({
  currentPage,
  setCurrentPage,
}: {
  currentPage: number;
  setCurrentPage: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [columns, setColumns] = useState(
    tarsisAppointmensColumns(t, router?.locale)
  );
  const [selectedTarsisStatusName, setSelectedTarsisStatusName] =
    useState<any>(1);
  const [countItems, setcountItems] = useState([]);

  const {
    tarsisAppointments,
    fetchingStatus,
    TotalRecords,
    tarsisDashboardCounts,
    tarsisDashboardCountsFetchingStatus,
  } = useSelector((state: any) => state.tarsisAppointment);

  console.log("tarsisDashboardCounts", tarsisDashboardCounts);

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = tarsisAppointments.map((item: { [x: string]: any }) =>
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
  console.log("currentPage", currentPage);
  useEffect(() => {
    if (currentPage !== 1) {
      fetchData();
    }
  }, [currentPage]);

  useEffect(() => {
    if (
      tarsisDashboardCountsFetchingStatus === "succeeded" &&
      tarsisDashboardCounts
    ) {
      const items = [
        {
          label: t("common:tarsis_count_label_pending"),
          value: 1,
          count: tarsisDashboardCounts?.PendingCount,
        },
        {
          label: t("common:tarsis_count_label_paid"),
          value: 2,
          count: tarsisDashboardCounts?.PaidCount,
        },
        {
          label: t("common:tarsis_count_label_cancelled"),
          value: 3,
          count: tarsisDashboardCounts?.CancelledCount,
        },
        {
          label: t("common:tarsis_count_label_chipinserted"),
          value: 4,
          count: tarsisDashboardCounts?.ChipInsertedCount,
        },
        {
          label: t("common:tarsis_count_label_verified"),
          value: 5,
          count: tarsisDashboardCounts?.VerifiedCount,
        },
        {
          label: t("common:tarsis_count_label_paymentfailed"),
          value: 6,
          count: tarsisDashboardCounts?.PaymentFailedCount,
        },
      ];
      setcountItems(items as []);
    }
  }, [tarsisDashboardCountsFetchingStatus]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getTarsisList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        status: selectedTarsisStatusName,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: ITEMS_PER_PAGE,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
  };

  return (
    <Fragment>
      <CountContent
        items={countItems}
        selectedCountItem={selectedTarsisStatusName}
        setSelectedCountItem={setSelectedTarsisStatusName}
        countType="tarsis"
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
      {fetchingStatus === "loading" ? (
        <TableLoader />
      ) : tarsisAppointments?.length < 1 ? (
        <NotFound description={t("common:no_tarsis_appointments")} />
      ) : (
        <Table
          columns={columns}
          scroll={{ x: 1000 }}
          pagination={paginationConfig}
          rowKey={(row: any) =>
            row.Id +
            "-" +
            row.AppointmentReference +
            "-" +
            row.Participant.DisplayParticipantNumber
          }
          dataSource={tarsisAppointments}
        />
      )}
      <ManageScheduleModal />
      <ScheduleFormModal />
      <UpdateLocationFormModal />
    </Fragment>
  );
}

export default ManageTarsisAppointment;
