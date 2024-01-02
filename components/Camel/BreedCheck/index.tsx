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
  formModalFourToggler,
  formModalThreeToggler,
  formModalToggler,
  formModalTwoToggler,
} from "../../../store/slices/commonSlice";
import {
  generateBreedCheckMessage,
  getAgeBreedCheckCamels,
} from "../../../store/slices/ageBreedCheckSlice";
import _ from "lodash";
import BlockUnblockBreedCheckFormModal from "./BlockUnblockBreedCheckFormModal";
import HoldUnholdBreedCheckFormModal from "./HoldUnholdBreedCheckFormModal";
import SendPendingBreedCheckMessageFormModal from "./SendPendingBreedCheckMessageFormModal";
import DocumentUpload from "../../DocumentUpload";
import DocumentViewer from "../../DocumentViewer";

function BreedCheck() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [fetchDataNow, setFetchDataNow] = useState(false);
  const [selectedAgeBreedCheckId, setSelectedAgeBreedCheckId] =
    useState<any>(null);

  const {
    ageBreedCheckCamels,
    fetchingStatus,
    TotalRecords,
    filters: ageBreedCheckFilters,
  } = useSelector((state: any) => state.ageBreedCheck);

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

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
      `Breed-Check-Camels-${date}`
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
            additionalButtons={
              <Buttons.Button
                onClick={() => {
                  dispatch(formModalFourToggler(true));
                  dispatch(generateBreedCheckMessage({}) as any);
                }}
              >
                {t("common:btn_text_send_pending_breed_check_message")}
              </Buttons.Button>
            }
          />
        }
      >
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
    </Fragment>
  );
}

export default BreedCheck;
