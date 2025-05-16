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
import { Col, Row, Space } from "antd";
import { formModalToggler } from "../../../store/slices/commonSlice";
import VerifyModal from "./VerifyModal";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText } from "../../Titles";
import { No, Yes } from "../../Statuses";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import Icons from "../../Icons";
import Buttons from "../../Buttons";
import Tooltip from "../../CustomTooltip";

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
        beginIndex: "",
        endIndex: "",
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
          <DevExpressTable
            data={camelTransferHistoryList?.map(
              (val: { [x: string]: any; IsActive: boolean }) => ({
                ...val,
                IsBannedLabel: val.Camel?.IsBanned
                  ? t("statuses_text_yes")
                  : t("statuses_text_no"),
              })
            )}
            keyExpr="TransferId"
            loading={fetchingStatus === "loading"}
            emptyTableMessage={t("common:no_camels_transfer_history_found")}
            tableTitle={t("common:camel_transfer_card_title")}
            tableSubTitle={t("common:camel_transfer_card_sub_title") ?? ""}
            columns={[
              {
                label: t(
                  "common:camels_transfer_table_column_TransferTypeString"
                ),
                value: "TransferTypeString",
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData.text || "-"}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:search_camels_table_column_microchip_number"),
                value: "Camel.MicrochipNumber",
              },
              {
                label: t("common:search_camels_table_column_camel_name"),
                value:
                  router?.locale === "ar"
                    ? "Camel.CamelNameA"
                    : "Camel.CamelNameE",
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData.text ||
                      cellData?.data?.Camel?.CamelNameE ||
                      cellData?.data?.Camel?.CamelNameA ||
                      "-"}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:camels_transfer_table_column_FromOwner"),
                value:
                  router?.locale === "ar"
                    ? "FromOwner.ParticipantNameA"
                    : "FromOwner.ParticipantNameE",
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData.text ||
                      cellData?.FromOwner?.ParticipantNameE ||
                      cellData?.FromOwner?.ParticipantNameA ||
                      "-"}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:camels_transfer_table_column_FromOwnerNo"),
                value: "FromOwner.DisplayParticipantNumber",
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData.text || "-"}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:camels_transfer_table_column_ToOwner"),
                value:
                  router?.locale === "ar"
                    ? "ToOwner.ParticipantNameA"
                    : "ToOwner.ParticipantNameE",
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData.text ||
                      cellData?.ToOwner?.ParticipantNameE ||
                      cellData?.ToOwner?.ParticipantNameA ||
                      "-"}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:camels_transfer_table_column_ToOwnerNo"),
                value: "ToOwner.DisplayParticipantNumber",
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData.text || "-"}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:camels_transfer_table_column_TransferDate"),
                value: "TransferDate",
                dataType: "date",

                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData?.data?.TransferDate
                      ? moment(cellData?.data?.TransferDate).format(
                          "DD/MM/YYYY"
                        )
                      : " - "}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:camels_transfer_table_column_CamelBlocked"),
                value: "IsBannedLabel",
                alignment: "center",
                cellRender: (cellData: any) =>
                  cellData?.data?.Camel?.IsBanned ? <Yes /> : <No />,
              },
              {
                label: "",
                value: "Action",
                allowFiltering: false,
                cellRender: (cellData: any) => (
                  <Space>
                    {(useCreateEditDeleteAccess(
                      _.trimStart(router?.pathname, "/"),
                      "Create"
                    ) ||
                      useCreateEditDeleteAccess(
                        _.trimStart(router?.pathname, "/"),
                        "Edit"
                      )) &&
                    cellData?.data?.TransferType === 2 &&
                    cellData?.data?.Camel?.IsTransferVerificationPending ? (
                      <Tooltip
                        placement="top"
                        title={t("common:table_tooltip_verify")}
                      >
                        <Buttons.Ghost
                          onClick={() => {
                            handleVerificationClick(cellData?.data?.TransferId);
                          }}
                        >
                          <Icons.CircleTick />
                        </Buttons.Ghost>
                      </Tooltip>
                    ) : null}
                  </Space>
                ),
              },
              {
                label: t("common:renewal_request_table_column_Comments"),
                value: "Comments",
                visible: false,
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData.text || "-"}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:renewal_request_table_column_VerifiedBy"),
                value: "VerifiedBy",
                visible: false,
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData.text || "-"}
                  </TableBlackText>
                ),
              },
              {
                label: t("common:transfer_request_table_column_VerifiedDate"),
                value: "VerifiedDate",
                dataType: "date",
                visible: false,
                cellRender: (cellData: any) => (
                  <TableBlackText noWrap={false}>
                    {cellData?.data?.VerifiedDate
                      ? moment(cellData?.data?.VerifiedDate).format(
                          "DD/MM/YYYY"
                        )
                      : " - "}
                  </TableBlackText>
                ),
              },
            ]}
          />
          {/* <Card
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
            }
          >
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
          </Card> */}
        </Col>
      </Row>
      <VerifyModal selectedCamelTransferId={selectedCamelTransferId} />
    </Fragment>
  );
}

export default CamelTransfer;
