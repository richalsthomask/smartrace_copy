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
        beginIndex: beginIndex,
        endIndex: endIndex,
        status: selectedTransferName,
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
      <ExtraContentContainer>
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
                }}>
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
      )}
      <TransferVerifyFormModal
        selectedTransferRequestId={selectedTransferRequestId}
      />
      <TransferRejectFormModal
        selectedTransferRequestId={selectedTransferRequestId}
      />
      <TransferRequestConfigurationModal />
    </Fragment>
  );
}

export default TransferRequestContent;
