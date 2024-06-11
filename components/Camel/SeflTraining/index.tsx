import moment from "moment";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import SelfTrainingFormModal from "./SelfTrainingFormModal";
import React, { Fragment, useEffect, useState } from "react";
import { exportTableToExcel } from "../../../lib/exportUtils";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import {
  deleteSelfTrainCamel,
  getSelfTrainList,
} from "../../../store/slices/selfTrainingSlice";
import {
  selfTrainingCamelsAdditionalColumns,
  selfTrainingCamelsColumns,
} from "../../../lib/columns";
import _ from "lodash";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function SelfTraining() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [fetchDataNow, setFetchDataNow] = useState(false);

  const deleteSelfTrainById = async (id: any) => {
    const resultAction = await dispatch(
      deleteSelfTrainCamel({ Id: id }) as any
    );
    if (deleteSelfTrainCamel.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:self_train_single_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    selfTrainingCamelsColumns(
      t,
      router?.locale,
      router?.pathname,
      deleteSelfTrainById
    )
  );

  const {
    selfTrainCamels,
    fetchingStatus,
    TotalRecords,
    filters: selfTrainFilters,
  } = useSelector((state: any) => state.selfTraining);

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  useEffect(() => {
    if (fetchDataNow && !_.isEmpty(selfTrainFilters)) {
      fetchData();
    }
  }, [currentPage, pageSize, fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getSelfTrainList({
        ...selfTrainFilters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = selfTrainCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `SelfTrainedCamels_${date}`, `Sheet`);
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
      <SelectParticipantAndCamel type="selfTrains" />
      <Card
        title={
          <CardTitle
            title={t("common:self_training_card_title")}
            subTitle={`${t("common:self_training_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={selfTrainingCamelsAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={false}
          />
        }>
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : selfTrainCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={selfTrainCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
        <SelfTrainingFormModal />
      </Card>
    </Fragment>
  );
}

export default SelfTraining;
