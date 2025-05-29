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
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText } from "../../Titles";
import { removeZeroAfterDecimal } from "../../../lib/utils";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import Buttons from "../../Buttons";
import Icons from "../../Icons";
import { Space } from "antd";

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
        beginIndex: "",
        endIndex: "",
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
      <DevExpressTable
        data={registrationRenewals}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_renewal_requests")}
        tableTitle={""}
        tableSubTitle={false}
        keyExpr="RenewalId"
        columns={[
          {
            label: t("common:renewal_request_table_column_RenewalReference"),
            value: "RenewalReference",
          },
          {
            label: t("common:renewal_request_table_column_RequestedDate"),
            value: "RequestedDate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.RequestedDate
                  ? moment(cellData?.data?.RequestedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:renewal_request_table_column_Participant"),
            value:
              router?.locale === "ar"
                ? "Participant.ParticipantNameA"
                : "Participant.ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.Participant?.ParticipantNameE ||
                  cellData?.data?.Participant?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:renewal_request_table_column_ParticipantNumber"),
            value: "Participant.DisplayParticipantNumber",
          },
          {
            label: t("common:renewal_request_table_column_Fees"),
            value: "Fees",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {t("common:price_text_with_value", {
                  price: removeZeroAfterDecimal(cellData?.data?.Fees),
                })}
              </TableBlackText>
            ),
          },
          {
            label: t("common:renewal_request_table_column_PaymentStatusString"),
            value: "PaymentStatusString",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:renewal_request_table_column_RenewalStatusString"),
            value: "RenewalStatusString",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:renewal_request_table_column_PaymentReferenceNumber"
            ),
            value: "PaymentReferenceNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:renewal_request_table_column_VerifiedBy"),
            value: "VerifiedBy",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:renewal_request_table_column_VerifiedDate"),
            value: "VerifiedDate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.VerifiedDate
                  ? moment(cellData?.data?.VerifiedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:renewal_request_table_column_Comments"),
            value: "Comments",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: "",
            value: "action",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart("SupportServices/ManageRenewal", "/"),
                  "Edit"
                ) && cellData?.data?.RenewalStatus == 2 ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_verify")}
                  >
                    <Buttons.Ghost
                      onClick={() => handleVerify(cellData?.data?.RenewalId)}
                    >
                      <Icons.CircleTick />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart("SupportServices/ManageRenewal", "/"),
                  "Edit"
                ) && cellData?.data?.RenewalStatus == 2 ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_reject")}
                  >
                    <Buttons.Ghost onClick={() => handleReject(cellData?.data)}>
                      <Icons.Reject />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
              </Space>
            ),
          },
          {
            label: t("common:renewal_request_table_column_PaidDate"),
            value: "PaidDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.PaidDate
                  ? moment(cellData?.data?.PaidDate).format("DD/MM/YYYY")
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
      )} */}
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
