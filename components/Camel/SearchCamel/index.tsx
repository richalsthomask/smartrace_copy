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
import SearchCamelFormModal from "./SearchCamelFormModal";
import { exportTableToExcel } from "../../../lib/exportUtils";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import React, { Fragment, useContext, useEffect, useState } from "react";
import {
  getCamelDetailById,
  getCamels,
} from "../../../store/slices/camelSlice";
import {
  searchCamelsAdditionalColumns,
  searchCamelsColumns,
} from "../../../lib/columns";
import {
  formModalToggler,
  getCamelAgeList,
  getCamelCategory,
  getCamelGender,
  getCamelStatus,
} from "../../../store/slices/commonSlice";
import _ from "lodash";

function SearchCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleCamelIdClick = (camelId: any) => {
    dispatch(
      getCamelDetailById({
        camelId: camelId,
      }) as any
    );
    dispatch(formModalToggler(true));
  };

  const handleParticipantIdClick = (participantId: any) => {
    router.push({
      pathname: "/Participant/Participants/[participantId]",
      query: { participantId: participantId },
    });
  };

  const [columns, setColumns] = useState(
    searchCamelsColumns(
      t,
      router?.locale,
      handleCamelIdClick,
      handleParticipantIdClick
    )
  );

  const {
    camels,
    fetchingStatus,
    TotalRecords,
    filters: camelFilters,
  } = useSelector((state: any) => state.camel);

  useEffect(() => {
    if (!_.isEmpty(camelFilters)) {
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
      getCamels({
        ...camelFilters,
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
    const filteredData = camels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `Camels_${date}`, `Sheet`);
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
      <SelectParticipantAndCamel type="camels" />
      <Card
        title={
          <CardTitle
            title={t("common:search_camels_card_title")}
            subTitle={`${t("common:search_camels_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={searchCamelsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : camels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={camels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <SearchCamelFormModal />
    </Fragment>
  );
}

export default SearchCamel;
