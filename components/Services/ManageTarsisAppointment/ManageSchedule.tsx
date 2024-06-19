import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import React, { Fragment, useEffect, useState } from "react";
import { tarsisManageScheduleColumns } from "../../../lib/columns";
import {
  activateInactivateSchedule,
  getTarsisSchedule,
  getTarsisScheduleById,
} from "../../../store/slices/tarsisAppointmentSlice";
import Buttons from "../../Buttons";
import { ButtonContainer } from "../style";
import {
  formModalToggler,
  formModalTwoToggler,
} from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function ManageSchedule() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const updateTarsisScheduleById = async (id: any) => {
    dispatch(formModalTwoToggler(true));
    dispatch(
      getTarsisScheduleById({
        scheduleId: id,
      }) as any
    );
  };

  const updateTarsisStatus = async (id: any) => {
    const resultAction = await dispatch(
      activateInactivateSchedule({ Id: id }) as any
    );
    if (activateInactivateSchedule.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:tarsis_schedule_activate_inactivate_successfully"),
          type: "success",
        })
      );
    } else {
      dispatch(
        createNotification({
          message: t("common:tarsis_schedule_activate_inactivate_error"),
          type: "success",
        })
      );
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [columns, setColumns] = useState(
    tarsisManageScheduleColumns(
      t,
      router?.locale,
      "SupportServices/ManageTarsisAppointment",
      updateTarsisScheduleById,
      updateTarsisStatus
    )
  );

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
      getTarsisSchedule({
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const { tarsisScheduleList, tarsisScheduleListFetchingStatus, TotalRecords } =
    useSelector((state: any) => state.tarsisAppointment);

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
    <Fragment>
      <ButtonContainer>
        <Buttons.Button onClick={() => dispatch(formModalTwoToggler(true))}>
          {t("common:btn_text_new_schedule")}
        </Buttons.Button>
      </ButtonContainer>
      {tarsisScheduleListFetchingStatus === "loading" ? (
        <TableLoader />
      ) : tarsisScheduleList?.length < 1 ? (
        <NotFound description={t("common:no_tarsis_schedules_found")} />
      ) : (
        <Table
          columns={columns}
          dataSource={tarsisScheduleList}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={paginationConfig}
        />
      )}
    </Fragment>
  );
}

export default ManageSchedule;
