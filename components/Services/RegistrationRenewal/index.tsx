import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  renewalRequestAdditionalColumns,
  renewalRequestColumns,
} from "../../../lib/columns";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import moment from "moment";
import { getRegistrationRenewalList } from "../../../store/slices/registrationRenewalSlice";
import CountContent from "../CountContent";
import { ExtraContentContainer } from "../style";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";
import _ from "lodash";

function RegistrationRenewalContent({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  selectedRenewalName,
  setSelectedRenewalName,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  selectedRenewalName: number;
  setSelectedRenewalName: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [columns, setColumns] = useState(
    renewalRequestColumns(t, router?.locale)
  );

  const {
    fetchingStatus,
    TotalRecords,
    registrationRenewals,
    registrationRenewalDashboardCounts,
    registrationRenewalDashboardCountsFetchingStatus,
  } = useSelector((state: any) => state.registrationRenewal);

  const [countItems, setcountItems] = useState([]);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = registrationRenewals.map(
      (item: { [x: string]: any }) =>
        columns.reduce((acc: any, column: any) => {
          const dataIndex = column.dataIndex;
          const title = _.capitalize(column.title);
          acc[title] = item[dataIndex];
          return acc;
        }, {})
    );
    exportTableToExcel(
      filteredData,
      `RegistrationRenewalList_${date}`,
      `Sheet`
    );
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
      getRegistrationRenewalList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        status: selectedRenewalName,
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
      registrationRenewalDashboardCountsFetchingStatus === "succeeded" &&
      registrationRenewalDashboardCounts
    ) {
      const items = [
        {
          label: t("common:registration_renewal_request_count_label_pending"),
          value: 1,
          count: registrationRenewalDashboardCounts?.PendingCount,
        },
        {
          label: t("common:registration_renewal_request_count_label_paid"),
          value: 2,
          count: registrationRenewalDashboardCounts?.PaidCount,
        },
        {
          label: t("common:registration_renewal_request_count_label_verified"),
          value: 3,
          count: registrationRenewalDashboardCounts?.VerifiedCount,
        },
        {
          label: t("common:registration_renewal_request_count_label_rejected"),
          value: 4,
          count: registrationRenewalDashboardCounts?.RejectedCount,
        },
        {
          label: t(
            "common:registration_renewal_request_count_label_payment_failed"
          ),
          value: 5,
          count: registrationRenewalDashboardCounts?.PaymentFailedCount,
        },
      ];
      setcountItems(items as []);
    }
  }, [registrationRenewalDashboardCountsFetchingStatus]);

  return (
    <Fragment>
      <CountContent
        items={countItems}
        selectedCountItem={selectedRenewalName}
        setSelectedCountItem={setSelectedRenewalName}
        countType="renewal"
      />
      <ExtraContentContainer>
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={renewalRequestAdditionalColumns(t, router?.locale)}
          additionalButtons={<Fragment></Fragment>}
        />
      </ExtraContentContainer>
      {fetchingStatus === "loading" ? (
        <TableLoader />
      ) : registrationRenewals?.length < 1 ? (
        <NotFound description={t("common:no_renewal_requests")} />
      ) : (
        <Table
          columns={columns}
          scroll={{ x: 1000 }}
          rowKey={(row: any) => row.RenewalId + "-" + row.RenewalReference}
          dataSource={registrationRenewals}
          pagination={paginationConfig}
        />
      )}
    </Fragment>
  );
}

export default RegistrationRenewalContent;
