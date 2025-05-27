import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  fineListAdditionalColumns,
  fineListColumns,
} from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { getFineList, setFilters } from "../../../store/slices/fineSlice";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import DocumentViewer from "../../DocumentViewer";
import {
  documentViewerToggler,
  setFilteredCamelsList,
  setFilteredParticipantsList,
} from "../../../store/slices/commonSlice";
import DevExpressTable from "../../devExpressTable/Table";
import Buttons from "../../Buttons";
import { TableBlackText, TableGreyText, TableYellowText } from "../../Titles";
import { Space } from "antd";
import Icons from "../../Icons";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import { No, Yes } from "../../Statuses";

function FineListContent({
  currentPage,
  setCurrentPage,
  setPageSize,
  pageSize,
}: {
  currentPage: number;
  setCurrentPage: any;
  setPageSize: any;
  pageSize: number;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { participantsList, camelsList } = useSelector(
    (state: any) => state.common
  );
  const { fineList, fineListStatus, TotalRecords, filters } = useSelector(
    (state: any) => state.fine
  );

  useEffect(() => {
    setFetchDataNow(true);
    if (typeof window !== "undefined") {
      const pageGoToDetails = sessionStorage.getItem("page_go_to_details");
      if (pageGoToDetails === "true") {
        const tempFilter = sessionStorage.getItem("lab_fine_filter");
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
        sessionStorage.removeItem("page_go_to_details");
      } else {
        sessionStorage.removeItem("lab_fine_filter");
      }
    }
  }, []);

  useEffect(() => {
    if (!_.isEmpty(filters)) {
      sessionStorage.setItem("lab_fine_filter", JSON.stringify(filters));
      sessionStorage.setItem(
        "participants_filtered_list",
        JSON.stringify(participantsList)
      );
      sessionStorage.setItem(
        "camels_filtered_list",
        JSON.stringify(camelsList)
      );
    }
  }, [filters, participantsList, camelsList, fineList]);

  const [fetchDataNow, setFetchDataNow] = useState(false);
  const [selectedFineId, setSelectedFineId] = useState<any>(null);

  const handleRefNoClick = (FineId: any) => {
    sessionStorage.setItem("page_go_to_details", "true");
    router.push({
      pathname: "/ResultManagement/FineSummary/[FineId]",
      query: { FineId: FineId },
    });
  };

  const handleDocumentViewerClick = (id: any) => {
    setSelectedFineId(id);
    dispatch(documentViewerToggler(true));
  };

  const [columns, setColumns] = useState(
    fineListColumns(
      t,
      router?.locale,
      handleRefNoClick,
      handleDocumentViewerClick
    )
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = fineList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `FineSummaryList_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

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
    dispatch(
      getFineList({
        beginIndex: "",
        endIndex: "",
        ...filters,
      }) as any
    );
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
      <DevExpressTable
        data={fineList?.map((val: { [x: string]: any; IsActive: boolean }) => ({
          ...val,

          IscamelBannedLabel: val.IscamelBanned
            ? t("common:statuses_text_yes")
            : t("common:statuses_text_no"),
          IsOwnerBannedLabel: val.IsOwnerBanned
            ? t("common:statuses_text_yes")
            : t("common:statuses_text_no"),
          HoldResultLabel: val.HoldResult
            ? t("common:statuses_text_yes")
            : t("common:statuses_text_no"),
        }))}
        loading={fineListStatus === "loading"}
        emptyTableMessage={t("common:no_fine_list")}
        tableTitle={t("common:fine_detail_payment_details_card_title")}
        tableSubTitle={false}
        columns={[
          {
            label: t("common:fine_list_table_column_FineReferenceNumber"),
            value: "FineReferenceNumber",
            cellRender: (cellData: any) => (
              <Buttons.Ghost
                onClick={() => {
                  handleRefNoClick(cellData?.data?.Id);
                }}
                style={{ padding: 0 }}
              >
                <TableYellowText>{cellData?.text}</TableYellowText>
              </Buttons.Ghost>
            ),
          },
          {
            label: t("common:fine_list_table_column_FineTypeName"),
            value: "FineTypeName",
          },
          {
            label: t("common:fine_list_table_column_TeamName"),
            value: "TeamName",
          },
          {
            label: t("common:fine_list_table_column_CategoryName"),
            value: "CategoryName",
          },
          {
            label: t("common:fine_list_table_column_ReasonName"),
            value: "ReasonName",
          },
          {
            label: t("common:trophy_qualification_table_column_Docs"),
            value: "Documents",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space>
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_explore")}
                >
                  <Buttons.Ghost
                    onClick={() =>
                      handleDocumentViewerClick(cellData?.data?.Id)
                    }
                  >
                    <Icons.ImportDark />
                  </Buttons.Ghost>
                </Tooltip>
              </Space>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_Event"),
            value: router?.locale === "ar" ? "EventNameA" : "EventNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.EventNameE ||
                  cellData?.data?.EventNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_Races"),
            value: router?.locale === "ar" ? "RaceNameA" : "RaceNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RaceNameE ||
                  cellData?.data?.RaceNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:age_breed_check_table_column_DisplayRaceExecutionDate"
            ),
            value: "DisplayRaceExecutionDate",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:age_breed_check_table_column_Round"),
            value: "RoundSerialNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_ParticipantNumber"),
            value: "ParticipantDetails.DisplayParticipantNumber",
          },
          {
            label: t(
              "common:participant_table_column_CountryOfregistrationName"
            ),
            value: "ParticipantDetails.CountryOfregistrationName",
          },
          {
            label: t("common:participant_table_column_ParticipantName"),
            value:
              router?.locale === "ar"
                ? "ParticipantDetails.ParticipantNameA"
                : "ParticipantDetails.ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.ParticipantDetails?.ParticipantNameE ||
                  cellData?.data?.ParticipantDetails?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:self_training__table_column_camel_name"),
            value:
              router?.locale === "ar"
                ? "CamelDetails.CamelNameA"
                : "CamelDetails.CamelNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.CamelDetails?.CamelNameE ||
                  cellData?.data?.CamelDetails?.CamelNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_microchip_number"),
            value: "CamelDetails.MicroChipNo",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || "-"}</TableGreyText>
            ),
          },
          {
            label: t("common:fine_list_table_column_CommentToolTip"),
            value: "CommentToolTip",
          },
          {
            label: t("common:fine_list_table_column_FineAmount"),
            value: "FineAmount",
          },
          {
            label: t("common:fine_list_table_column_PaidAmount"),
            value: "PaidAmount",
          },
          {
            label: t("common:search_camels_table_column_camel_banned"),
            value: "IscamelBannedLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IscamelBanned ? <Yes /> : <No />,
          },
          {
            label: t("common:search_camels_table_column_owner_banned"),
            value: "IsOwnerBannedLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsOwnerBanned ? <Yes /> : <No />,
          },
          {
            label: t("common:age_breed_check_table_column_HoldResult"),
            value: "HoldResultLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.HoldResult ? <Yes /> : <No />,
          },
          {
            label: t("common:search_camels_table_column_created_by"),
            value: "CreatedBy",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_created_date"),
            value: "CreatedDate",
            dataType: "date",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.CreatedDate
                  ? moment(cellData?.data?.CreatedDate).format("DD/MM/YYYY")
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
                {cellData.text || "-"}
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
      {/* <Card
        title={
          <CardTitle
            title={t("common:fine_detail_payment_details_card_title")}
            subTitle={false}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={fineListAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {fineListStatus === "loading" ? (
          <TableLoader />
        ) : fineList?.length < 1 ? (
          <NotFound description={t("common:no_fine_list")} />
        ) : (
          <Table
            columns={columns}
            dataSource={fineList}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <DocumentViewer keyValue={selectedFineId} docSource="FNM" />
    </Fragment>
  );
}

export default FineListContent;
