import React, { Fragment, useEffect, useState } from "react";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import Card from "../../CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import ExtraContent from "../ExtraContent";
import {
  camelAgeBreedCheckAdditionalColumns,
  camelAgeBreedCheckColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import Buttons from "../../Buttons";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import CancelBreedCheckFormModal from "./CancelBreedCheckFormModal";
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
import {
  generateBreedCheckMessage,
  getAgeBreedCheckCamels,
  getAgeBreedCheckDashBoard,
  resetAgeBreedCheckDetails,
  setFilters,
} from "../../../store/slices/ageBreedCheckSlice";
import _ from "lodash";
import BlockUnblockBreedCheckFormModal from "./BlockUnblockBreedCheckFormModal";
import HoldUnholdBreedCheckFormModal from "./HoldUnholdBreedCheckFormModal";
import SendPendingBreedCheckMessageFormModal from "./SendPendingBreedCheckMessageFormModal";
import DocumentUpload from "../../DocumentUpload";
import DocumentViewer from "../../DocumentViewer";
import BreedCheckFormModal from "./BreedCheckFormModal";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import AgeBreedCheckDashboardCountContent from "../AgeBreedCheckDashboardCountContent";
import ContentHeader from "../../ContentHeader";
import { Space } from "antd";

function BreedCheck() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [fetchDataNow, setFetchDataNow] = useState(false);
  const [selectedAgeBreedCheckId, setSelectedAgeBreedCheckId] =
    useState<any>(null);

  const { camelsList, participantsList } = useSelector(
    (state: any) => state.common
  );
  const { ageBreedCheckCamels, fetchingStatus, TotalRecords, filters } =
    useSelector((state: any) => state.ageBreedCheck);

  useEffect(() => {
    dispatch(getAgeBreedCheckDashBoard({ checkType: 2 }) as any);
    setFetchDataNow(true);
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
        if (!_.isEmpty(filters)) {
          const payload = {
            ...filters,
            beginIndex: 0,
            endIndex: 9,
          };
          dispatch(getAgeBreedCheckCamels(payload) as any);
        }
        sessionStorage.removeItem("page_go_to_details");
      }
    }
  }, []);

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

  const status1And2Count = _.filter(
    ageBreedCheckCamels,
    (camel) => camel.Status === 1 || camel.Status === 2
  ).length;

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

  const handleApplicationNoClick = (BreedCheckId: any) => {
    sessionStorage.setItem("page_go_to_details", "true");
    router.push({
      pathname: "/Camel/BreedCheck/[BreedCheckId]",
      query: { BreedCheckId: BreedCheckId },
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
      "breed",
      cancelAgeBreedCheckRequest,
      blockUnblockAgeBreedCheckRequest,
      holdUnHoldAgeBreedCheckRequest,
      handleApplicationNoClick,
      handleDocumentAddClick,
      handleDocumentViewerClick
    )
  );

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
    exportTableToExcel(filteredData, `BreedCheck_${date}`, `Sheet`);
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
        subTitle={false}
        title={t("common:camel_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_camel_management"),
          },
          {
            title: t("common:bread_crumb_title_breed_check"),
          },
        ]}
        buttonSectionChildren={
          <Space>
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Edit"
            ) && status1And2Count > 0 ? (
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalFourToggler(true));
                  dispatch(generateBreedCheckMessage({}) as any);
                }}>
                {t("common:btn_text_send_pending_breed_check_message")}
              </Buttons.Button>
            ) : null}
            {useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Create"
            ) ? (
              <Buttons.Add
                onClick={() => {
                  dispatch(resetAgeBreedCheckDetails());
                  dispatch(formModalFiveToggler(true));
                  // router.push({
                  //   pathname: "/Camel/BreedCheck/NewBreedCheck",
                  // });
                }}>
                {t("common:btn_text_new_breed_check")}
              </Buttons.Add>
            ) : null}
          </Space>
        }
      />
      <AgeBreedCheckDashboardCountContent />
      <SelectParticipantAndCamel type="breedCkeck" />
      <Card
        title={
          <CardTitle
            title={t("common:breed_check_card_title")}
            subTitle={`${t("common:breed_check_card_sub_title")}`}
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
          <NotFound description={t("common:no_breed_check_camels")} />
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
      <CancelBreedCheckFormModal
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
      />
      <BlockUnblockBreedCheckFormModal
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
      <HoldUnholdBreedCheckFormModal
        selectedAgeBreedCheckId={selectedAgeBreedCheckId}
        setFetchDataNow={setFetchDataNow}
      />
      <DocumentUpload keyValue={selectedAgeBreedCheckId} docSource="BRC" />
      <DocumentViewer keyValue={selectedAgeBreedCheckId} docSource="BRC" />
      <SendPendingBreedCheckMessageFormModal />
      <BreedCheckFormModal setCurrentPage={setCurrentPage} />
    </Fragment>
  );
}

export default BreedCheck;
