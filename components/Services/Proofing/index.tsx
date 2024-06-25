import React, { Fragment, useEffect, useState } from "react";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import CountContent from "../CountContent";
import { ExtraContentContainer } from "../style";
import ExtraContent from "../../Camel/ExtraContent";
import moment from "moment";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Buttons from "../../Buttons";
import {
  formModalFiveToggler,
  formModalFourToggler,
  getProofingType,
} from "../../../store/slices/commonSlice";
import Table from "../../../components/CustomTable";
import {
  proofingRequestAdditionalColumns,
  proofingRequestColumns,
} from "../../../lib/columns";
import {
  cancelProofingRequest,
  getProofingCamels,
  getProofingConfigDetails,
  getProofingList,
} from "../../../store/slices/proofingRequestSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import ProofingCamelsModal from "./ProofingCamelsModal";
import ProofingConfigurationModal from "./ProofingConfigurationModal";
import _ from "lodash";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import PopConfirmModal from "../../PopConfirmModal";

function ProofingContent({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  selectedProofingName,
  setSelectedProofingName,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  selectedProofingName: number;
  setSelectedProofingName: any;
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

  const handleCamelCountClick = (data: any) => {
    dispatch(formModalFourToggler(true));
    dispatch(getProofingCamels(data) as any);
  };

  const handleProofingRequestCancel = async (data: any) => {
    setRecordToDelete(data);
    setConfirmProofingRequestCancelModalVisible(true);
  };

  const handleConfirmProofingRequestCancel = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      cancelProofingRequest(recordToDelete) as any
    );
    if (cancelProofingRequest.fulfilled.match(resultAction)) {
      fetchData();
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:proofing_request_cancelled_success"),
          type: "success",
        })
      );
      setConfirmProofingRequestCancelModalVisible(false);
    }
    setBtnLoading(false);
  };

  const [columns, setColumns] = useState(
    proofingRequestColumns(
      t,
      router?.locale,
      handleCamelCountClick,
      handleProofingRequestCancel
    )
  );

  const {
    fetchingStatus,
    TotalRecords,
    proofinRequests,
    proofingDashboardCountFetching,
    proofingDashboardCounts,
  } = useSelector((state: any) => state.proofinRequest);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = proofinRequests.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `Proofing_${date}`, `Sheet`);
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
      getProofingList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        type: selectedProofingName,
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
        _.trimStart("SupportServices/ProofingMaster", "/"),
        "View"
      ) ? (
        <CountContent
          items={proofingDashboardCounts}
          selectedCountItem={selectedProofingName}
          setSelectedCountItem={setSelectedProofingName}
          countType="proofing"
          loading={proofingDashboardCountFetching === "loading"}
        />
      ) : null}
      <ExtraContentContainer>
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={proofingRequestAdditionalColumns(
            t,
            router?.locale
          )}
          additionalButtons={
            <Fragment>
              {useCreateEditDeleteAccess(
                _.trimStart("SupportServices/ProofingMaster", "/"),
                "Edit"
              ) ? (
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    dispatch(formModalFiveToggler(true));
                    dispatch(getProofingType({}) as any);
                    dispatch(
                      getProofingConfigDetails({ proofingType: 1 }) as any
                    );
                  }}>
                  {t("common:btn_text_configuration")}
                </Buttons.Button>
              ) : null}
            </Fragment>
          }
        />
      </ExtraContentContainer>
      {fetchingStatus === "loading" ? (
        <TableLoader />
      ) : proofinRequests?.length < 1 ? (
        <NotFound description={t("common:no_proofing_requests")} />
      ) : (
        <Table
          columns={columns}
          scroll={{ x: 1000 }}
          rowKey={(row: any) => row.Id + "-" + row.ProofingRefernce}
          dataSource={proofinRequests}
          pagination={paginationConfig}
          currentPage={currentPage}
          onChange={handleTableChange}
        />
      )}
      <ProofingCamelsModal />
      <ProofingConfigurationModal />
      <PopConfirmModal
        open={confirmProofingRequestCancelModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmProofingRequestCancelModalVisible}
        onClick={() => {
          handleConfirmProofingRequestCancel();
        }}
        message={t("common:proofing_request_cancel_confirm_text")}
      />
    </Fragment>
  );
}

export default ProofingContent;
