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
  formModalFourToggler,
  formModalThreeToggler,
  formModalToggler,
  formModalTwoToggler,
} from "../../../store/slices/commonSlice";
import CancelAgeCheckFormModal from "./CancelAgeCheckFormModal";
import BlockUnblockAgeCheckFormModal from "./BlockUnblockAgeCheckFormModal";
import HoldUnholdAgeCheckFormModal from "./HoldUnholdAgeCheckFormModal";
import _ from "lodash";
import SendPendingAgeCheckMessageFormModal from "./SendPendingAgeCheckMessageFormModal";
import Buttons from "../../Buttons";
import DocumentUpload from "../../DocumentUpload";
import AgeCheckFormModal from "./AgeCheckFormModal";
import DocumentViewer from "../../DocumentViewer";

function AgeCheckContent() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [fetchDataNow, setFetchDataNow] = useState(false);
  const [selectedAgeBreedCheckId, setSelectedAgeBreedCheckId] =
    useState<any>(null);

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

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
      "age",
      cancelAgeBreedCheckRequest,
      blockUnblockAgeBreedCheckRequest,
      holdUnHoldAgeBreedCheckRequest,
      handleApplicationNoClick,
      handleDocumentAddClick,
      handleDocumentViewerClick
    )
  );

  const {
    ageBreedCheckCamels,
    fetchingStatus,
    TotalRecords,
    filters: ageBreedCheckFilters,
  } = useSelector((state: any) => state.ageBreedCheck);

  useEffect(() => {
    if (fetchDataNow) {
      fetchData();
    }
  }, [currentPage, fetchDataNow]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API

    if (!_.isEmpty(ageBreedCheckFilters)) {
      dispatch(
        getAgeBreedCheckCamels({
          ...ageBreedCheckFilters,
          beginIndex: beginIndex,
          endIndex: endIndex,
        }) as any
      );
    }
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = ageBreedCheckCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Camel-Age-Check-Camels-${date}`,
      `Age-Check-Camels-${date}`
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setFetchDataNow(true);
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
            additionalButtons={
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalFourToggler(true));
                  dispatch(generateAgeCheckMessage({}) as any);
                }}
              >
                {t("common:btn_text_send_pending_age_check_message")}
              </Buttons.Button>
            }
          />
        }
      >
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
