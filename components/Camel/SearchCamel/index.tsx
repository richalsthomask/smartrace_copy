import moment from "moment";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import CustomTable from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import SearchCamelFormModal from "./SearchCamelFormModal";
import { exportTableToExcel } from "../../../lib/exportUtils";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import React, { Fragment, useContext, useEffect, useState } from "react";
import {
  getCamelDetailById,
  getCamels,
} from "../../../store/slices/camelSlice";
import {
  searchCamelsAdditionalColumns,
  searchCamelsColumns,
} from "../../../lib/columns";
import {
  formModalToggler,
  getCamelAgeList,
  getCamelCategory,
  getCamelGender,
  getCamelStatus,
} from "../../../store/slices/commonSlice";
import _ from "lodash";
import Buttons from "../../Buttons";
import { TableBlackText, TableGreyText, TableYellowText } from "../../Titles";
import { Active, Inactive } from "../../Statuses";
import DevExpressTable from "../../devExpressTable/Table";

function SearchCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleCamelIdClick = (camelId: any) => {
    dispatch(
      getCamelDetailById({
        camelId: camelId,
      }) as any
    );
    dispatch(formModalToggler(true));
  };

  const handleParticipantIdClick = (participantId: any) => {
    router.push({
      pathname: "/Participant/Participants/[participantId]",
      query: { participantId: participantId },
    });
  };

  const [columns, setColumns] = useState(
    searchCamelsColumns(
      t,
      router?.locale,
      handleCamelIdClick,
      handleParticipantIdClick
    )
  );

  const {
    camels,
    fetchingStatus,
    TotalRecords,
    filters: camelFilters,
  } = useSelector((state: any) => state.camel);

  useEffect(() => {
    if (!_.isEmpty(camelFilters)) {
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
      getCamels({
        ...camelFilters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = camels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `Camels_${date}`, `Sheet`);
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
      <SelectParticipantAndCamel type="camels" />
      <DevExpressTable
        data={camels?.map((val: { [x: string]: any; IsActive: boolean }) => ({
          ...val,
          IsActiveLabel: val.IsActive
            ? t("statuses_text_active")
            : t("statuses_text_inactive"),
          IsCamelBannedLabel: val.IsCamelBanned
            ? t("statuses_text_active")
            : t("statuses_text_inactive"),
          IsOwnerBannedLabel: val.IsOwnerBanned
            ? t("statuses_text_active")
            : t("statuses_text_inactive"),
          IsTrainerBannedLabel: val.IsTrainerBanned
            ? t("statuses_text_active")
            : t("statuses_text_inactive"),
        }))}
        loading={fetchingStatus === "loading"}
        emptyTableMessage={t("common:no_camels_found")}
        tableTitle={t("common:search_camels_card_title")}
        tableSubTitle={t("common:search_camels_card_sub_title") ?? ""}
        columns={[
          {
            label: t("common:search_camels_table_column_id"),
            value: "Id",
            cellRender: (cellData: any) => (
              <Buttons.Ghost
                onClick={() => handleCamelIdClick(cellData.text)}
                style={{ padding: 0 }}
              >
                <TableYellowText>{cellData.text}</TableYellowText>
              </Buttons.Ghost>
            ),
          },

          {
            label: t("common:search_camels_table_column_camel_name"),
            value: router?.locale === "ar" ? "CamelNameA" : "CamelNameE",
          },
          {
            label: t("common:search_camels_table_column_microchip_number"),
            value: "MicrochipNumber",
            cellRender: (cellData: any) => {
              const linkedMicrochipNumbers = _.split(
                cellData?.data?.LinkedMicroChipNumbers,
                ","
              );
              return (
                <div>
                  <TableGreyText>{cellData.text}</TableGreyText>
                  <div>
                    {_.map(linkedMicrochipNumbers, (microChipNumber, index) => (
                      <TableGreyText
                        key={`camel-list-microchipnumber-linked-microchipnumber-item-${index}`}
                      >
                        {microChipNumber}
                      </TableGreyText>
                    ))}
                  </div>
                </div>
              );
            },
          },
          {
            label: t("common:search_camels_table_column_gender"),
            value: "GenderName",
          },
          {
            label: t("common:search_camels_table_column_category"),
            value: "CamelCategoryName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:search_camels_table_column_age"),
            value: "AgeName",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text}</TableGreyText>
            ),
          },
          {
            label: t("common:search_camels_table_column_participant_number"),
            value: "DisplayParticipantNumber",
            cellRender: (cellData: any) => (
              <Buttons.Ghost
                onClick={() =>
                  handleParticipantIdClick(cellData?.data?.ParticipantId)
                }
                style={{ padding: 0 }}
              >
                <TableYellowText>{cellData.text || "-"}</TableYellowText>
              </Buttons.Ghost>
            ),
          },
          {
            label: t("common:search_camels_table_column_participant"),
            value: router?.locale === "ar" ? "ParticipantA" : "ParticipantE",
          },
          {
            label: t("common:search_camels_table_column_trainer_number"),
            value: "DisplayTrainerNumber",
            cellRender: (cellData: any) => (
              <Buttons.Ghost
                onClick={() =>
                  handleParticipantIdClick(cellData?.data?.ParticipantId)
                }
                style={{ padding: 0 }}
              >
                <TableYellowText>{cellData?.text || "-"}</TableYellowText>
              </Buttons.Ghost>
            ),
            alignment: "center",
          },
          {
            label: t("common:search_camels_table_column_trainer"),
            value: router?.locale === "ar" ? "TrainerNameA" : "TrainerNameE",
            cellRender: (cellData: any) => (
              <TableGreyText>
                {cellData?.text ||
                  cellData?.data?.TrainerNameE ||
                  cellData?.data?.TrainerNameA ||
                  "-"}
              </TableGreyText>
            ),
          },
          {
            label: t("common:search_camels_table_column_type"),
            value: "CamelStatusName",
          },
          {
            label: t("common:search_camels_table_column_is_active"),
            value: "IsActiveLabel",
            alignment: "center",
            filterOperations: ["startswith"],
            cellRender: (cellData: any) =>
              cellData?.data?.IsActive ? <Active /> : <Inactive />,
          },
          {
            label: t("common:search_camels_table_column_camel_banned"),
            value: "IsCamelBannedLabel",
            alignment: "center",
            filterOperations: ["startswith"],
            cellRender: (cellData: any) =>
              cellData?.data?.IsCamelBanned ? <Active /> : <Inactive />,
          },
          {
            label: t("common:search_camels_table_column_owner_banned"),
            value: "IsOwnerBannedLabel",
            alignment: "center",
            filterOperations: ["startswith"],
            cellRender: (cellData: any) =>
              cellData?.data?.IsOwnerBanned ? <Active /> : <Inactive />,
          },
          {
            label: t("common:search_camels_table_column_trainer_banned"),
            value: "IsTrainerBannedLabel",
            alignment: "center",
            filterOperations: ["startswith"],
            cellRender: (cellData: any) =>
              cellData?.data?.IsTrainerBanned ? <Active /> : <Inactive />,
          },
          {
            label: t("common:search_camels_table_column_source"),
            value: "Source",
          },
          {
            label: t("common:search_camels_table_column_breeder"),
            value: "Breeder",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.text || " - "}
              </TableBlackText>
            ),
            visible: false,
          },
          {
            label: t("common:search_camels_table_column_breeder_mobile_no"),
            value: "BreederMobileNo",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.text || " - "}
              </TableBlackText>
            ),
            visible: false,
          },
          {
            label: t("common:search_camels_table_column_checking_date"),
            value: "CheckingDate",

            dataType: "date",
            visible: false,
          },
          {
            label: t("common:search_camels_table_column_created_by"),
            value: "CreatedBy",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.text || " - "}
              </TableBlackText>
            ),
            visible: false,
          },
          {
            label: t("common:search_camels_table_column_created_date"),
            value: "CreatedDate",
            visible: false,
            dataType: "date",
          },
          {
            label: t("common:search_camels_table_column_modified_by"),
            value: "ModifiedBy",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.text || " - "}
              </TableBlackText>
            ),
            visible: false,
          },
          {
            label: t("common:search_camels_table_column_modified_date"),
            value: "ModifiedDate",
            dataType: "date",

            visible: false,
          },
          {
            label: t("common:search_camels_table_column_reg_status"),
            value: "RegistartionStatusName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData?.text || " - "}
              </TableBlackText>
            ),
            visible: false,
          },
          {
            label: t("common:search_camels_table_column_registration_date"),
            value: "RegistrationDate",
            dataType: "date",

            visible: false,
          },
        ]}
      />
      {/* <Card
        title={
          <CardTitle
            title={t("common:search_camels_card_title")}
            subTitle={`${t("common:search_camels_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={searchCamelsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : camels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <CustomTable
            columns={columns}
            dataSource={camels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <SearchCamelFormModal />
    </Fragment>
  );
}

export default SearchCamel;
