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
import { getTransferRequestList } from "../../../store/slices/transferRequestSlice";
import {
  formModalSevenToggler,
  formModalSixToggler,
  getTransferRequestType,
} from "../../../store/slices/commonSlice";
import TransferVerifyFormModal from "./TransferVerifyFormModal";
import TransferRequestConfigurationModal from "./TransferRequestConfigurationModal";
import _ from "lodash";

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
  };

  const [columns, setColumns] = useState(
    transferRequestColumns(t, router?.locale, handleVerificationClick)
  );

  const [countItems, setcountItems] = useState([]);

  const {
    fetchingStatus,
    TotalRecords,
    transferRequests,
    transferRequestDashboardCountsFetchingStatus,
    transferRequestDashboardCounts,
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
    setCurrentPage(pagination);
    setPageSize(pagination.pageSize);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
  };

  useEffect(() => {
    if (
      transferRequestDashboardCountsFetchingStatus === "succeeded" &&
      transferRequestDashboardCounts
    ) {
      const items = [
        {
          label: t("common:transfer_request_count_label_pending"),
          value: 1,
          count: transferRequestDashboardCounts?.PendingCount,
        },
        {
          label: t("common:transfer_request_count_label_approved"),
          value: 2,
          count: transferRequestDashboardCounts?.ApprovedCount,
        },
        {
          label: t("common:transfer_request_count_label_rejected"),
          value: 3,
          count: transferRequestDashboardCounts?.RejectedCount,
        },
        {
          label: t("common:transfer_request_count_label_success"),
          value: 4,
          count: transferRequestDashboardCounts?.SuccessCount,
        },
        {
          label: t("common:transfer_request_count_label_failed"),
          value: 5,
          count: transferRequestDashboardCounts?.FailedCount,
        },
        {
          label: t("common:transfer_request_count_label_paid"),
          value: 6,
          count: transferRequestDashboardCounts?.PaidCount,
        },
      ];
      setcountItems(items as []);
    }
  }, [transferRequestDashboardCountsFetchingStatus]);

  return (
    <Fragment>
      <CountContent
        items={countItems}
        selectedCountItem={selectedTransferName}
        setSelectedCountItem={setSelectedTransferName}
        countType="transfer"
      />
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
        />
      )}
      <TransferVerifyFormModal
        selectedTransferRequestId={selectedTransferRequestId}
      />
      <TransferRequestConfigurationModal />
    </Fragment>
  );
}

export default TransferRequestContent;
