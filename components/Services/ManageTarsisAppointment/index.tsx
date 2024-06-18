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
  pageSize,
  setPageSize,
  selectedTarsisStatusName,
  setSelectedTarsisStatusName,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  selectedTarsisStatusName: number;
  setSelectedTarsisStatusName: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [columns, setColumns] = useState(
    tarsisAppointmensColumns(
      t,
      router?.locale,
      "SupportServices/ManageTarsisAppointment"
    )
  );

  const {
    TotalRecords,
    fetchingStatus,
    tarsisAppointments,
    tarsisDashboardCounts,
    tarsisDashboardCountsFetchingStatus,
  } = useSelector((state: any) => state.tarsisAppointment);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = tarsisAppointments.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `TarseesAppointments_${date}`, `Sheet`);
  };

  useEffect(() => {
    if (selectedTarsisStatusName) {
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
      getTarsisList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        status: selectedTarsisStatusName,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination);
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
    <Fragment>
      <CountContent
        items={tarsisDashboardCounts?.DashboardCounts}
        selectedCountItem={selectedTarsisStatusName}
        setSelectedCountItem={setSelectedTarsisStatusName}
        countType="tarsis"
        loading={tarsisDashboardCountsFetchingStatus === "loading"}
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
                onClick={() => dispatch(formModalToggler(true))}>
                {t("common:btn_text_manage_schedule")}
              </Buttons.Button>

              <Buttons.Button
                filled={false}
                onClick={() => dispatch(formModalThreeToggler(true))}>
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
          rowKey={(row: any) => row?.Id}
          dataSource={tarsisAppointments}
        />
      )}
      <ManageScheduleModal />
      <ScheduleFormModal selectedTarsisStatusName={selectedTarsisStatusName} />
      <UpdateLocationFormModal />
    </Fragment>
  );
}

export default ManageTarsisAppointment;
