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
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableYellowText } from "../../Titles";
import { proofingType } from "../../../lib/utils";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import { Space } from "antd";
import Icons from "../../Icons";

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
      // fetchData();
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
        beginIndex: "",
        endIndex: "",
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
      <DevExpressTable
        data={proofinRequests}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_proofing_requests")}
        tableTitle={""}
        tableSubTitle={false}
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
                }}
              >
                {t("common:btn_text_configuration")}
              </Buttons.Button>
            ) : null}
          </Fragment>
        }
        columns={[
          {
            label: t("common:proofing_request_table_column_ProofingRefernce"),
            value: "ProofingRefernce",
            cellRender: (cellData: any) => (
              <TableYellowText>{cellData.text}</TableYellowText>
            ),
          },
          {
            label: t("common:proofing_request_table_column_ProofTypeString"),
            value: "ProofType",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {proofingType(cellData.text, t)}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_ParticipantNumber"),
            value: "Participant.ParticipantNumber",
            cellRender: (cellData: any) => (
              <TableYellowText>
                {cellData?.data?.Participant?.ParticipantNumber}
              </TableYellowText>
            ),
          },
          {
            label: t("common:participant_table_column_ParticipantName"),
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
            label: t("common:proofing_request_table_column_CamelCount"),
            value: "CamelCount",
            alignment: "center",
            cellRender: (cellData: any) => (
              <Buttons.Ghost
                onClick={() =>
                  handleCamelCountClick({
                    proofingType: cellData?.data?.ProofType,
                    appointmentDate: moment(
                      cellData?.data?.AppointmentDate
                    ).format("YYYY-MM-DD"),
                    appointmentTime: moment(
                      moment().format("YYYY-MM-DD") +
                        " " +
                        cellData?.data?.AppointmentTime
                    ).format("HH:mm"),
                    participantId: cellData?.data?.Participant?.Id,
                  })
                }
                style={{ padding: 0 }}
              >
                <TableYellowText>{cellData.text}</TableYellowText>
              </Buttons.Ghost>
            ),
          },
          {
            label: t("common:tarsis_appointment_table_column_AppointmentDate"),
            value: "AppointmentDate",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.AppointmentDate
                  ? moment(cellData?.data?.AppointmentDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:proofing_request_table_column_AppointmentTime"),
            value: "AppointmentTime",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "_"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_created_date"),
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
            label: "",
            value: "DeleteQualification",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                {useCreateEditDeleteAccess(
                  _.trimStart("SupportServices/ProofingMaster", "/"),
                  "Edit"
                ) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_print")}
                  >
                    <Buttons.Ghost onClick={() => {}}>
                      <Icons.Print />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart("SupportServices/ProofingMaster", "/"),
                  "Delete"
                ) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_cancel")}
                  >
                    <Buttons.Ghost
                      onClick={() =>
                        handleProofingRequestCancel({
                          ProofType: cellData?.data?.ProofType,
                          AppointmentDate: moment(
                            cellData?.data?.AppointmentDate
                          ).format("YYYY-MM-DD"),
                          AppointmentTime: moment(
                            moment().format("YYYY-MM-DD") +
                              " " +
                              cellData?.data?.AppointmentTime
                          ).format("HH:mm"),
                          ParticipantId: cellData?.data?.Participant?.Id,
                        })
                      }
                    >
                      <Icons.CloseCircle />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
              </Space>
            ),
          },
          {
            label: t("common:search_camels_table_column_created_by"),
            value: "CreatedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "_"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:proofing_request_table_column_CancelledBy"),
            value: "CancelledBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "_"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:proofing_request_table_column_CancelledDate"),
            value: "CancelledDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.CancelledDate
                  ? moment(cellData?.data?.CancelledDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_modified_by"),
            value: "ModifiedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "_"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_modified_date"),
            value: "ModifiedDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.ModifiedDate
                  ? moment(cellData?.data?.ModifiedDate).format("DD/MM/YYYY")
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
                  }}
                >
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
      )} */}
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
