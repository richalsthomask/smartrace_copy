import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  camelTransferAdditionalColumns,
  camelTransferColumns,
} from "../../../lib/columns";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { getCamelTransferHistory } from "../../../store/slices/camelTransferSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import FilterForm from "./FilterForm";
import { Col, Row } from "antd";
import { formModalToggler } from "../../../store/slices/commonSlice";
import VerifyModal from "./VerifyModal";

function CamelTransfer() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [selectedCamelTransferId, setSelectedCamelTransferId] = useState(null);

  const handleVerificationClick = (id: any) => {
    setSelectedCamelTransferId(id);
    dispatch(formModalToggler(true));
  };

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [columns, setColumns] = useState(
    camelTransferColumns(
      t,
      router?.locale,
      router?.pathname,
      handleVerificationClick
    )
  );

  const {
    camelTransferHistoryList,
    fetchingStatus,
    TotalRecords,
    filters: camelTransferFilters,
  } = useSelector((state: any) => state.camelTransfer);

  useEffect(() => {
    if (!_.isEmpty(camelTransferFilters)) {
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
      getCamelTransferHistory({
        ...camelTransferFilters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = camelTransferHistoryList.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          const title = _.capitalize(column.title);
          acc[title] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(filteredData, `CamelTransferList_${date}`, `Sheet`);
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
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <FilterForm />
        </Col>
        <Col span={24}>
          <Card
            title={
              <CardTitle
                title={t("common:camel_transfer_card_title")}
                subTitle={`${t("common:camel_transfer_card_sub_title")}`}
              />
            }
            extra={
              <ExtraContent
                columns={columns}
                setColumns={setColumns}
                handleExportClick={handleExportClick}
                additionalColumns={camelTransferAdditionalColumns(
                  t,
                  router?.locale
                )}
                additionalButtons={false}
              />
            }>
            {fetchingStatus === "loading" ? (
              <TableLoader />
            ) : camelTransferHistoryList?.length < 1 ? (
              <NotFound
                description={t("common:no_camels_transfer_history_found")}
              />
            ) : (
              <Table
                columns={columns}
                dataSource={camelTransferHistoryList}
                scroll={{ x: 1000 }}
                currentPage={currentPage}
                onChange={handleTableChange}
                rowKey={(row: { Id: any }) => row.Id}
                pagination={paginationConfig}
              />
            )}
          </Card>
        </Col>
      </Row>
      <VerifyModal selectedCamelTransferId={selectedCamelTransferId} />
    </Fragment>
  );
}

export default CamelTransfer;
