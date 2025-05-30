import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { newsAdditionalColumns, newsColumns } from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import AddNewsFormModal from "./AddNewsFormModal";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  activateInActivateNews,
  getNewsList,
  setSelectedNews,
} from "../../../store/slices/newsSlice";
import _ from "lodash";
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText } from "../../Titles";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import Icons from "../../Icons";
import Buttons from "../../Buttons";

function NewsManagement() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [fetchDataNow, setFetchDataNow] = useState(false);

  const { newsList, newsListStatus, TotalRecords } = useSelector(
    (state: any) => state.news
  );

  const handleEditNews = (news: any) => {
    dispatch(setSelectedNews(news));
    dispatch(formModalToggler(true));
  };

  const handleActiveInactiveNews = async (news: any) => {
    const resultAction = await dispatch(
      activateInActivateNews({ Id: news?.Id }) as any
    );
    if (activateInActivateNews.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: news?.IsActive
            ? t("common:news_management_inactive_success")
            : t("common:news_management_active_success"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    newsColumns(t, router?.locale, handleEditNews, handleActiveInactiveNews)
  );

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = newsList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `NewsList_${date}`, `Sheet`);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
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
      getNewsList({
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  return (
    <Fragment>
      <DevExpressTable
        data={newsList?.map((val: { [x: string]: any; IsActive: boolean }) => ({
          ...val,
          IsActiveLabel: val.IsActive
            ? t("common:table_tooltip_active")
            : t("common:table_tooltip_inactive"),
        }))}
        // keyExpr="EventId"

        loading={newsListStatus === "loading"}
        emptyTableMessage={t("common:no_news")}
        tableTitle={t("common:news_card_title")}
        tableSubTitle={false}
        columns={[
          {
            label: t("common:news_table_column_NewsTitle"),
            value: "NewsTitle",
            cellRender: (cellData: any) => (
              <TableBlackText
                noWrap={false}
                style={{
                  maxWidth: "500px",
                  wordBreak: "break-word",
                  whiteSpace: "normal",
                }}
              >
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:news_table_column_NewsDescription"),
            value: "NewsDescription",
            cellRender: (cellData: any) => (
              <TableBlackText
                noWrap={false}
                style={{
                  maxWidth: "500px",
                  wordBreak: "break-word",
                  whiteSpace: "normal",
                }}
              >
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:news_table_column_ImagePath"),
            value: "ImagePath",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:news_table_column_Race"),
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
            label: t("common:news_table_column_IsActive"),
            value: "IsActiveLabel",
            filterOperations: ["startsWith"],
            cellRender: (cellData: any) =>
              cellData?.data?.IsActive ? (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_active")}
                >
                  <Popconfirm
                    placement="bottom"
                    title={t("common:popup_confirm_alert_text")}
                    description={t(
                      "common:news_management_inactive_confirm_text"
                    )}
                    onConfirm={() => {
                      handleActiveInactiveNews(cellData?.data);
                    }}
                    okText={t("common:popup_confirm_ok_text")}
                    cancelText={t("common:popup_confirm_cancel_text")}
                    loading={false}
                  >
                    <Icons.SuccessFilled />
                  </Popconfirm>
                </Tooltip>
              ) : (
                <Tooltip
                  placement="top"
                  title={t("common:table_tooltip_inactive")}
                >
                  <Popconfirm
                    placement="bottom"
                    title={t("common:popup_confirm_alert_text")}
                    description={t(
                      "common:news_management_active_confirm_text"
                    )}
                    onConfirm={() => {
                      handleActiveInactiveNews(cellData?.data);
                    }}
                    okText={t("common:popup_confirm_ok_text")}
                    cancelText={t("common:popup_confirm_cancel_text")}
                    loading={false}
                  >
                    <Icons.CloseFilled />
                  </Popconfirm>
                </Tooltip>
              ),
          },
          {
            label: "",
            value: "DeleteQualification",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Tooltip placement="top" title={t("common:table_tooltip_edit")}>
                <Buttons.Ghost
                  onClick={() => {
                    handleEditNews(cellData?.data);
                  }}
                >
                  <Icons.EditTwo />
                </Buttons.Ghost>
              </Tooltip>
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
          <CardTitle title={t("common:news_card_title")} subTitle={false} />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={newsAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {newsListStatus === "loading" ? (
          <TableLoader />
        ) : newsList?.length < 1 ? (
          <NotFound description={t("common:no_news")} />
        ) : (
          <Table
            columns={columns}
            dataSource={newsList}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card> */}
      <AddNewsFormModal />
    </Fragment>
  );
}

export default NewsManagement;
