import moment from "moment";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import { ENDINDEX } from "../../../lib/constants";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import SearchCamelFormModal from "./SearchCamelFormModal";
import { exportTableToExcel } from "../../../lib/exportUtils";
import React, { Fragment, useContext, useState } from "react";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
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

function SearchCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);

  const handleCamelIdClick = (camelId: any) => {
    dispatch(
      getCamelDetailById({
        camelId: camelId,
      }) as any
    );
    dispatch(formModalToggler(true));
    dispatch(getCamelStatus({}) as any);
    dispatch(getCamelGender({}) as any);
    dispatch(getCamelAgeList({}) as any);
    dispatch(getCamelCategory({}) as any);
  };

  const [columns, setColumns] = useState(
    searchCamelsColumns(t, router?.locale, handleCamelIdClick)
  );

  const {
    camels,
    fetchingStatus,
    TotalRecord,
    filters: camelFilters,
  } = useSelector((state: any) => state.camel);

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    console.log("pagination.current", pagination.current);
    dispatch(
      getCamels({
        ...camelFilters,
        beginIndex: (pagination.current - 1) * TotalRecord,
        endIndex: (pagination.current - 1) * TotalRecord + ENDINDEX,
      }) as any
    );
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = camels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Camel-Management-Search-Camels-${date}`,
      `Search-Camels-${date}`
    );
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
            handleBulkDelete={undefined}
            additionalButtons={false}
            updateStatusClick={undefined}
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
          />
        )}
        <SearchCamelFormModal />
      </Card>
    </Fragment>
  );
}

export default SearchCamel;
