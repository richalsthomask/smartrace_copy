import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import React, { Fragment, useState } from "react";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import SelfTrainingFormModal from "./SelfTrainingFormModal";
import {
  selfTrainingCamelsAdditionalColumns,
  selfTrainingCamelsColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";

function SelfTraining() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [columns, setColumns] = useState(
    selfTrainingCamelsColumns(t, router?.locale)
  );

  const {
    selfTrainCamels,
    fetchingStatus,
    TotalRecord,
    filters: selfTrainFilters,
  } = useSelector((state: any) => state.selfTraining);

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = selfTrainCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Camel-Management-Self-Trained-Camels-${date}`,
      `Self-Trained-Camels-${date}`
    );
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
            handleBulkDelete={undefined}
            additionalButtons={false}
            updateStatusClick={undefined}
          />
        }
      >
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
          />
        )}
        <SelfTrainingFormModal />
      </Card>
    </Fragment>
  );
}

export default SelfTraining;
