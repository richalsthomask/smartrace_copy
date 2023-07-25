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
  formModalFourToggler,
  formModalToggler,
} from "../../../store/slices/commonSlice";
import Table from "../../../components/CustomTable";
import {
  proofingRequestAdditionalColumns,
  proofingRequestColumns,
} from "../../../lib/columns";
import {
  cancelProofingRequest,
  getProofingCamels,
  getProofingList,
} from "../../../store/slices/proofingRequestSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import ProofingCamelsModal from "./ProofingCamelsModal";

function ProofingContent({
  currentPage,
  setCurrentPage,
}: {
  currentPage: number;
  setCurrentPage: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleCamelCountClick = (data: any) => {
    dispatch(formModalFourToggler(true));
    dispatch(getProofingCamels(data) as any);
  };

  const handleProofingRequestCancel = async (data: any) => {
    console.log("data", data);
    const resultAction = await dispatch(cancelProofingRequest(data) as any);
    if (cancelProofingRequest.fulfilled.match(resultAction)) {
      fetchData();
      dispatch(
        createNotification({
          message: t("common:proofing_request_cancelled_success"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    proofingRequestColumns(
      t,
      router?.locale,
      handleCamelCountClick,
      handleProofingRequestCancel
    )
  );

  const { fetchingStatus, TotalRecords, proofinRequests } = useSelector(
    (state: any) => state.proofinRequest
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = proofinRequests.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Services-Proofing-${date}`,
      `Proofing-${date}`
    );
  };

  useEffect(() => {
    if (currentPage !== 1) {
      fetchData();
    }
  }, [currentPage]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getProofingList({
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: ITEMS_PER_PAGE,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
  };

  return (
    <Fragment>
      <CountContent
        items={[]}
        setTableLoading={false}
        selectedTarsisStatusName={"undefined"}
        setSelectedTarsisStatusName={() => {}}
      />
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
              <Buttons.Button
                filled={false}
                onClick={() => dispatch(formModalToggler(true))}
              >
                {t("common:btn_text_configuration")}
              </Buttons.Button>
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
        />
      )}
      <ProofingCamelsModal />
    </Fragment>
  );
}

export default ProofingContent;
