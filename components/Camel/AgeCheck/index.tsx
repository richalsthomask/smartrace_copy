import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  camelAgeBreedCheckAdditionalColumns,
  camelAgeBreedCheckColumns,
} from "../../../lib/columns";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import moment from "moment";
import {
  generateAgeCheckMessage,
  getAgeBreedCheckCamels,
  getAgeBreedCheckDashBoard,
  resetAgeBreedCheckDetails,
  setFilters,
} from "../../../store/slices/ageBreedCheckSlice";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import Card from "../../CustomCard";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import {
  documentUploadFormToggler,
  documentViewerToggler,
  formModalFiveToggler,
  formModalFourToggler,
  formModalThreeToggler,
  formModalToggler,
  formModalTwoToggler,
  setFilteredCamelsList,
  setFilteredParticipantsList,
} from "../../../store/slices/commonSlice";
import CancelAgeCheckFormModal from "./CancelAgeCheckFormModal";
import BlockUnblockAgeCheckFormModal from "./BlockUnblockAgeCheckFormModal";
import HoldUnholdAgeCheckFormModal from "./HoldUnholdAgeCheckFormModal";
import _, { filter } from "lodash";
import Buttons from "../../Buttons";
import DocumentUpload from "../../DocumentUpload";
import DocumentViewer from "../../DocumentViewer";
import AgeCheckFormModal from "./AgeCheckFormModal";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import AgeBreedCheckDashboardCountContent from "../AgeBreedCheckDashboardCountContent";
import SendPendingAgeCheckMessageFormModal from "./SendPendingAgeCheckMessageFormModal";
import { Space } from "antd";
import ContentHeader from "../../ContentHeader";

function AgeCheckContent() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [fetchDataNow, setFetchDataNow] = useState(false);
  const [selectedAgeBreedCheckId, setSelectedAgeBreedCheckId] =
    useState<any>(null);
  const [showMessageSendingButton, setShowMessageSendingButton] =
    useState(false);

  const { camelsList, participantsList } = useSelector(
    (state: any) => state.common
  );

  const { ageBreedCheckCamels, fetchingStatus, TotalRecords, filters } =
    useSelector((state: any) => state.ageBreedCheck);

  useEffect(() => {
    setFetchDataNow(true);
    dispatch(getAgeBreedCheckDashBoard({ checkType: 1 }) as any);
    if (typeof window !== "undefined") {
      const pageGoToDetails = sessionStorage.getItem("page_go_to_details");
      if (pageGoToDetails === "true") {
        const tempFilter = sessionStorage.getItem("age_breed_check_filter");
        const tempParticipantList = sessionStorage.getItem(
          "participants_filtered_list"
        );
        const tempCamelList = sessionStorage.getItem("camels_filtered_list");
        if (typeof tempFilter === "string") {
          const fil = JSON.parse(tempFilter);
          dispatch(setFilters(fil));
        }
        if (typeof tempParticipantList === "string") {
          const part = JSON.parse(tempParticipantList);
          dispatch(setFilteredParticipantsList(part));
        }
        if (typeof tempCamelList === "string") {
          const came = JSON.parse(tempCamelList);
          dispatch(setFilteredCamelsList(came));
        }
        const payload = {
          ...filters,
          beginIndex: 0,
          endIndex: 9,
        };
        if (!_.isEmpty(filters)) {
          dispatch(getAgeBreedCheckCamels(payload) as any);
        }
        sessionStorage.removeItem("page_go_to_details");
      }
    }
  }, []);

  useEffect(() => {
    if (fetchingStatus === "succeeded" && ageBreedCheckCamels.length > 0) {
      const status1And2Count = _.filter(
        ageBreedCheckCamels,
        (camel) => camel.Status === 1 || camel.Status === 2
      ).length;
      if (status1And2Count > 0) {
        setShowMessageSendingButton(true);
      } else {
        setShowMessageSendingButton(false);
      }
    }
  }, [fetchingStatus, ageBreedCheckCamels]);

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      sessionStorage.setItem("age_breed_check_filter", JSON.stringify(filters));
      sessionStorage.setItem(
        "participants_filtered_list",
        JSON.stringify(participantsList)
      );
      sessionStorage.setItem(
        "camels_filtered_list",
        JSON.stringify(camelsList)
      );
    }
  }, [filters, participantsList, camelsList, ageBreedCheckCamels]);

  const cancelAgeBreedCheckRequest = (id: any) => {
    setSelectedAgeBreedCheckId(id);
    dispatch(formModalToggler(true));
  };

  const blockUnblockAgeBreedCheckRequest = (id: any, type: string) => {
    setSelectedAgeBreedCheckId({
      Id: id,
      IsBlocked: type,
    });
    dispatch(formModalTwoToggler(true));
  };

  const holdUnHoldAgeBreedCheckRequest = (id: any, type: string) => {
    setSelectedAgeBreedCheckId({
      Id: id,
      HoldResult: type,
    });
    dispatch(formModalThreeToggler(true));
  };

  const handleApplicationNoClick = (AgeCheckId: any) => {
    sessionStorage.setItem("page_go_to_details", "true");
    router.push({
      pathname: "/Camel/AgeCheck/[AgeCheckId]",
      query: { AgeCheckId: AgeCheckId },
    });
  };

  const handleDocumentAddClick = (id: any) => {
    setSelectedAgeBreedCheckId(id);
    dispatch(documentUploadFormToggler(true));
  };

  const handleDocumentViewerClick = (id: any) => {
    setSelectedAgeBreedCheckId(id);
    dispatch(documentViewerToggler(true));
  };

  const [columns, setColumns] = useState(
    camelAgeBreedCheckColumns(
      t,
      router?.locale,
      router?.pathname,
      "age",
      cancelAgeBreedCheckRequest,
      blockUnblockAgeBreedCheckRequest,
      holdUnHoldAgeBreedCheckRequest,
      handleApplicationNoClick,
      handleDocumentAddClick,
      handleDocumentViewerClick
    )
  );

  useEffect(() => {
    if (fetchDataNow) {
      fetchData();
    }
  }, [currentPage, pageSize, fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API

    if (!_.isEmpty(filters)) {
      dispatch(
        getAgeBreedCheckCamels({
          ...filters,
          beginIndex: beginIndex,
          endIndex: endIndex,
        }) as any
      );
    }
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = ageBreedCheckCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `AgeCheck_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
    setFetchDataNow(true);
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
      <ContentHeader
        title={t("common:camel_management_content_header_title")}
        subTitle={false}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_camel_management"),
          },
          {
            title: t("common:bread_crumb_title_age_check"),
          },
        ]}
        buttonSectionChildren={
          <Space>
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Edit"
            ) && showMessageSendingButton ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalFourToggler(true));
                  dispatch(generateAgeCheckMessage({}) as any);
                }}>
                {t("common:btn_text_send_pending_age_check_message")}
              </Buttons.Button>
            ) : null}
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Create"
            ) ? (
              <Buttons.Add
                onClick={() => {
                  console.log("fsdfsdf");
                  dispatch(formModalFiveToggler(true));
                  dispatch(resetAgeBreedCheckDetails());
                }}>
                {t("common:btn_text_new_age_check")}
              </Buttons.Add>
            ) : null}
          </Space>
        }
      />
      <AgeBreedCheckDashboardCountContent />
      <SelectParticipantAndCamel type="ageCkeck" />
      <Card
        title={
          <CardTitle
            title={t("common:age_check_card_title")}
            subTitle={`${t("common:age_check_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={camelAgeBreedCheckAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={false}
          />
        }>
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : ageBreedCheckCamels?.length < 1 ? (
          <NotFound description={t("common:no_age_check_camels")} />
        ) : (
          <Table
            columns={columns}
            dataSource={ageBreedCheckCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <CancelAgeCheckFormModal
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
      />
      <BlockUnblockAgeCheckFormModal
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
      <HoldUnholdAgeCheckFormModal
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
      <SendPendingAgeCheckMessageFormModal />
      <DocumentUpload keyValue={selectedAgeBreedCheckId} docSource="AGC" />
      <DocumentViewer keyValue={selectedAgeBreedCheckId} docSource="AGC" />
      <AgeCheckFormModal setCurrentPage={setCurrentPage} />
    </Fragment>
  );
}

export default AgeCheckContent;
