import moment from "moment";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import ExtraContent from "../../Camel/ExtraContent";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import {
  participantsAdditionalColumns,
  participantsColumns,
} from "../../../lib/columns";
import {
  getParticipantList,
  getParticipantsDetailById,
} from "../../../store/slices/participantSlice";
import ParticipantsFormModal from "./ParticipantsFormModal";
import { formModalToggler } from "../../../store/slices/commonSlice";
import _ from "lodash";
import FilterForm from "./FilterForm";

function SerchParticipants() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleParticipantIdClick = (participantId: any) => {
    router.push({
      pathname: "/Participant/Participants/[participantId]",
      query: { participantId: participantId },
    });
  };

  const [columns, setColumns] = useState(
    participantsColumns(t, router?.locale, handleParticipantIdClick)
  );

  const {
    participants,
    fetchingStatus,
    TotalRecords,
    filters: participantFilters,
  } = useSelector((state: any) => state.participant);
  console.log(participantFilters);
  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = participants.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `Participants_${date}`, `Sheet`);
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getParticipantList({
        ...participantFilters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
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
    <Fragment>
      <FilterForm />
      <Card
        title={
          <CardTitle
            title={t("common:participant_card_title")}
            subTitle={`${t("common:participant_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={participantsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : participants?.length < 1 ? (
          <NotFound description={t("common:no_participants_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={participants}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
        <ParticipantsFormModal />
      </Card>
    </Fragment>
  );
}

export default SerchParticipants;
