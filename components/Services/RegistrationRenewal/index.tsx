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
import {
  getRegistrationRenewalList,
  verifyRegistrationRenewalRequest,
} from "../../../store/slices/registrationRenewalSlice";
import CountContent from "../CountContent";
import { ExtraContentContainer } from "../style";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import PopConfirmModal from "../../PopConfirmModal";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { formModalTenToggler } from "../../../store/slices/commonSlice";
import RegistrationRenewalRejectFormModal from "./RegistrationRenewalRejectFormModal";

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

  const [recordToDelete, setRecordToDelete] = useState<any>(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [
    confirmProofingRequestCancelModalVisible,
    setConfirmProofingRequestCancelModalVisible,
  ] = useState(false);

  const handleVerify = async (RenewalId: any) => {
    setRecordToDelete(RenewalId);
    setConfirmProofingRequestCancelModalVisible(true);
  };

  const handleReject = async (renewalRequest: any) => {
    dispatch(formModalTenToggler(true));
    setRecordToDelete(renewalRequest);
  };

  const handleConfirmVerify = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      verifyRegistrationRenewalRequest({ RenewalId: recordToDelete }) as any
    );
    if (verifyRegistrationRenewalRequest.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:renewal_requests_verify_success"),
          type: "success",
        })
      );
      setConfirmProofingRequestCancelModalVisible(false);
    }
    setBtnLoading(false);
  };
  const [columns, setColumns] = useState(
    renewalRequestColumns(
      t,
      router?.locale,
      "SupportServices/ManageRenewal",
      handleVerify,
      handleReject
    )
  );

  const {
    fetchingStatus,
    TotalRecords,
    registrationRenewals,
    registrationRenewalDashboardCounts,
    registrationRenewalDashboardCountsFetchingStatus,
  } = useSelector((state: any) => state.registrationRenewal);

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
        _.trimStart("SupportServices/ManageRenewal", "/"),
        "View"
      ) ? (
        <CountContent
          items={registrationRenewalDashboardCounts}
          selectedCountItem={selectedRenewalName}
          setSelectedCountItem={setSelectedRenewalName}
          countType="renewal"
          loading={
            registrationRenewalDashboardCountsFetchingStatus === "loading"
          }
        />
      ) : null}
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
          currentPage={currentPage}
          onChange={handleTableChange}
        />
      )}
      <RegistrationRenewalRejectFormModal recordToDelete={recordToDelete} />
      <PopConfirmModal
        open={confirmProofingRequestCancelModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmProofingRequestCancelModalVisible}
        onClick={() => {
          handleConfirmVerify();
        }}
        message={t("common:renewal_verify_confirm_text")}
      />
    </Fragment>
  );
}

export default RegistrationRenewalContent;
