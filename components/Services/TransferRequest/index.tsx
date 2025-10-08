import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  transferRequestAdditionalColumns,
  transferRequestColumns,
} from "../../../lib/columns";
import CountContent from "../CountContent";
import { ExtraContentContainer } from "../style";
import ExtraContent from "../../Camel/ExtraContent";
import { exportTableToExcel } from "../../../lib/exportUtils";
import moment from "moment";
import Buttons from "../../Buttons";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../../components/CustomTable";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  getTransferRequestList,
  getVerifyRejectReason,
} from "../../../store/slices/transferRequestSlice";
import {
  documentViewerToggler,
  formModalElevenToggler,
  formModalSevenToggler,
  formModalSixToggler,
  getLocalizedStringByCode,
  getTransferRequestType,
} from "../../../store/slices/commonSlice";
import TransferVerifyFormModal from "./TransferVerifyFormModal";
import TransferRequestConfigurationModal from "./TransferRequestConfigurationModal";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import TransferRejectFormModal from "./TransferRejectFormModal";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText } from "../../Titles";
import Tooltip from "../../CustomTooltip";
import { Space } from "antd";
import Icons from "../../Icons";
import DocumentViewer from "../../DocumentViewer";

function TransferRequestContent({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  selectedTransferName,
  setSelectedTransferName,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  selectedTransferName: number;
  setSelectedTransferName: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [selectedTransferRequestId, setSelectedTransferRequestId] =
    useState(null);

  const handleVerificationClick = (id: any) => {
    dispatch(formModalSixToggler(true));
    setSelectedTransferRequestId(id);
    dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_TRF_CFM__TRANSFER_VERIFY",
      }) as any
    );
  };

  const handleRejectClick = async (id: any) => {
    setSelectedTransferRequestId(id);
    dispatch(formModalElevenToggler(true));
    dispatch(getVerifyRejectReason({}) as any);
    dispatch(
      getLocalizedStringByCode({
        resourceCode: "SMR_RCS_TRF_CFM__TRANSFER_PUBLISH_REJECT",
      }) as any
    );
  };

  const [columns, setColumns] = useState(
    transferRequestColumns(
      t,
      router?.locale,
      "SupportServices/TransferRequest",
      handleVerificationClick,
      handleRejectClick
    )
  );

  const {
    fetchingStatus,
    TotalRecords,
    transferRequests,
    transferRequestDashboardCounts,
    transferRequestDashboardCountsFetchingStatus,
  } = useSelector((state: any) => state.transferRequest);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = transferRequests.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `TransferRequestList_${date}`, `Sheet`);
  };

  useEffect(() => {
    if (currentPage !== 1) {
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
      getTransferRequestList({
        beginIndex: "",
        endIndex: "",
        status: selectedTransferName,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleDocumentViewerClick = (id: any) => {
    setSelectedTransferRequestId(id);
    dispatch(documentViewerToggler(true));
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
      {useCreateEditDeleteAccess(
        _.trimStart("SupportServices/TransferRequest", "/"),
        "View"
      ) ? (
        <CountContent
          items={transferRequestDashboardCounts}
          selectedCountItem={selectedTransferName}
          setSelectedCountItem={setSelectedTransferName}
          countType="transfer"
          loading={transferRequestDashboardCountsFetchingStatus === "loading"}
        />
      ) : null}
      <DevExpressTable
        data={transferRequests}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_transfer_requests")}
        tableTitle={""}
        tableSubTitle={false}
        additionalButtons={
          <Fragment>
            <Buttons.Button
              filled={false}
              onClick={() => {
                dispatch(formModalSevenToggler(true));
                dispatch(getTransferRequestType({}) as any);
              }}
            >
              {t("common:btn_text_manage_configuration")}
            </Buttons.Button>
          </Fragment>
        }
        columns={[
          {
            label: t(
              "common:transfer_request_table_column_RequestReferenceNumber"
            ),
            value: "RequestReferenceNumber",
          },
          {
            label: t("common:transfer_request_table_column_TransferTypeName"),
            value: "TransferTypeName",
          },
          {
            label: t("common:transfer_request_table_column_RequestTypeName"),
            value: "RequestTypeName",
          },
          {
            label: t("common:transfer_request_table_column_RequestDate"),
            value: "CreatedDate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.CreatedDate
                  ? moment(cellData?.data?.CreatedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:transfer_request_table_column_FromParticipant"),
            value:
              router?.locale === "ar"
                ? "FromParticipant.ParticipantNameA"
                : "FromParticipant.ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.FromParticipant?.ParticipantNameE ||
                  cellData?.data?.FromParticipant?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:transfer_request_table_column_FromParticipantNumber"
            ),
            value: "FromParticipant.DisplayParticipantNumber",
          },
          {
            label: t("common:transfer_request_table_column_ToParticipant"),
            value:
              router?.locale === "ar"
                ? "ToParticipant.ParticipantNameA"
                : "ToParticipant.ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.ToParticipant?.ParticipantNameE ||
                  cellData?.data?.ToParticipant?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:transfer_request_table_column_ToParticipantNumber"
            ),
            value: "ToParticipant.DisplayParticipantNumber",
          },
          {
            label: t("common:search_camels_table_column_camel_name"),
            value:
              router?.locale === "ar" ? "Camel.CamelNameA" : "Camel.CamelNameE",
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
            label: t("common:search_camels_table_column_microchip_number"),
            value: "Camel.MicrochipNumber",
          },
          {
            label: t("common:transfer_request_table_column_NewCamelName"),
            value: "NewCamelName",
          },
          {
            label: t("common:transfer_request_table_column_RequestStatusName"),
            value: "RequestStatusName",
          },
          {
            label: t("common:trophy_qualification_table_column_Docs"),
            value: "Documents",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_explore")}
                >
                  <Buttons.Ghost
                    onClick={() =>
                      handleDocumentViewerClick(cellData?.data?.Id)
                    }
                  >
                    <Icons.ImportDark />
                  </Buttons.Ghost>
                </Tooltip>
              </Space>
            ),
          },
          {
            label: "",
            value: "Action",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart("SupportServices/TransferRequest", "/"),
                  "Edit"
                ) &&
                (cellData?.data?.RequestStatus === 1 ||
                  cellData?.data?.RequestStatus === 2) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_reject")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleRejectClick(cellData?.data?.Id);
                      }}
                    >
                      <Icons.Reject />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart("SupportServices/TransferRequest", "/"),
                  "Edit"
                ) && cellData?.data?.RequestStatus === 2 ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_verify")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleVerificationClick(cellData?.data?.Id);
                      }}
                    >
                      <Icons.Verify />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart("SupportServices/TransferRequest", "/"),
                  "Edit"
                ) && cellData?.data?.RequestStatus === 6 ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_reject")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleRejectClick(cellData?.data?.Id);
                      }}
                    >
                      <Icons.Reject />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
              </Space>
            ),
          },
          {
            label: t("common:transfer_request_table_column_Age"),
            value: "AgeName",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:transfer_request_table_column_ApprovedDate"),
            value: "ApprovedDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.ApprovedDate
                  ? moment(cellData?.data?.ApprovedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_gender"),
            value: "Camel.GenderName",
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
                  ? moment(cellData?.data?.VerifiedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
        ]}
      />
      {/* <ExtraContentContainer>
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={transferRequestAdditionalColumns(
            t,
            router?.locale
          )}
          additionalButtons={
            <Fragment>
              <Buttons.Button
                filled={false}
                onClick={() => {
                  dispatch(formModalSevenToggler(true));
                  dispatch(getTransferRequestType({}) as any);
                }}
              >
                {t("common:btn_text_manage_configuration")}
              </Buttons.Button>
            </Fragment>
          }
        />
      </ExtraContentContainer>
      {fetchingStatus === "loading" ? (
        <TableLoader />
      ) : transferRequests?.length < 1 ? (
        <NotFound description={t("common:no_transfer_requests")} />
      ) : (
        <Table
          columns={columns}
          scroll={{ x: 1000 }}
          rowKey={(row: any) => row.Id + "-" + row.ProofingRefernce}
          dataSource={transferRequests}
          pagination={paginationConfig}
          currentPage={currentPage}
          onChange={handleTableChange}
        />
      )} */}
      <TransferVerifyFormModal
        selectedTransferRequestId={selectedTransferRequestId}
      />
      <TransferRejectFormModal
        selectedTransferRequestId={selectedTransferRequestId}
        fetchData={fetchData}
      />
      <TransferRequestConfigurationModal />
      <DocumentViewer keyValue={selectedTransferRequestId} docSource="CTR" />
    </Fragment>
  );
}

export default TransferRequestContent;
