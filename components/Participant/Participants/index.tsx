import moment from "moment";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import ExtraContent from "../../Camel/ExtraContent";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import {
  participantsAdditionalColumns,
  participantsColumns,
} from "../../../lib/columns";
import {
  getParticipantList,
  getParticipantsDetailById,
} from "../../../store/slices/participantSlice";
import ParticipantsFormModal from "./ParticipantsFormModal";
import { formModalToggler } from "../../../store/slices/commonSlice";
import _ from "lodash";
import FilterForm from "./FilterForm";
import DevExpressTable from "../../devExpressTable/Table";
import Buttons from "../../Buttons";
import { TableBlackText, TableYellowText } from "../../Titles";

function SerchParticipants() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleParticipantIdClick = (participantId: any) => {
    router.push({
      pathname: "/Participant/Participants/[participantId]",
      query: { participantId: participantId },
    });
  };

  const [columns, setColumns] = useState(
    participantsColumns(t, router?.locale, handleParticipantIdClick)
  );

  const {
    participants,
    fetchingStatus,
    TotalRecords,
    filters: participantFilters,
  } = useSelector((state: any) => state.participant);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = participants.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `Participants_${date}`, `Sheet`);
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    participantFilters?.participantId &&
      dispatch(
        getParticipantList({
          ...participantFilters,
          beginIndex: "",
          endIndex: "",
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
      <FilterForm />
      <DevExpressTable
        data={participants?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            StatusLabel:
              val.Status === 1
                ? t("common:statuses_text_active")
                : t("common:statuses_text_inactive"),
          })
        )}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_participants_found")}
        tableTitle={t("common:participant_card_title")}
        tableSubTitle={t("common:participant_card_sub_title") ?? ""}
        columns={[
          {
            label: t("common:participant_table_column_ParticipantNumber"),
            value: "DisplayParticipantNumber",
            cellRender: (cellData: any) => (
              <Buttons.Ghost
                onClick={() => handleParticipantIdClick(cellData?.data?.Id)}
                style={{ padding: 0 }}
              >
                <TableYellowText>{cellData?.text}</TableYellowText>
              </Buttons.Ghost>
            ),
          },
          {
            label: t("common:participant_table_column_ParticipantTypeName"),
            value: "ParticipantTypeName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>{cellData.text}</TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_ParticipantName"),
            value:
              router?.locale === "ar" ? "ParticipantNameA" : "ParticipantNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.ParticipantNameE ||
                  cellData?.data?.ParticipantNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_RegistrationDate"),
            value: "RegistrationDate",
            dataType: "date",

            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.RegistrationDate
                  ? moment(cellData?.data?.RegistrationDate).format(
                      "DD/MM/YYYY"
                    )
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t(
              "common:participant_table_column_CountryOfregistrationName"
            ),
            value: "CountryOfregistrationName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>{cellData.text}</TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_ExpiryDate"),
            value: "ExpiryDate",
            dataType: "date",

            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.ExpiryDate
                  ? moment(cellData?.data?.ExpiryDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_DOB"),
            value: "DOB",
            dataType: "date",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.DOB
                  ? moment(cellData?.data?.DOB).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_NationalityName"),
            value: "NationalityName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>{cellData.text}</TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_IdNumber"),
            value: "IdNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>{cellData.text}</TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_IdIssuedCountryName"),
            value: "IdIssuedCountryName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_Source"),
            value: "Source",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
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
            label: t("common:participant_table_column_Email"),
            value: "Email",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_MobileNumber"),
            value: "MobileNumber",
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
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
            visible: false,
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.data?.ModifiedDate
                  ? moment(cellData?.data?.ModifiedDate).format("DD/MM/YYYY")
                  : " - "}
              </TableBlackText>
            ),
          },
          {
            label: t("common:participant_table_column_Id"),
            value: "Id",
            visible: false,
            alignment: "center",
            cellRender: (cellData: any) => (
              <TableYellowText>{cellData.text || "-"}</TableYellowText>
            ),
          },
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:participant_card_title")}
            subTitle={`${t("common:participant_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={participantsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : participants?.length < 1 ? (
          <NotFound description={t("common:no_participants_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={participants}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <ParticipantsFormModal />
    </Fragment>
  );
}

export default SerchParticipants;
