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
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  return (
    <Fragment>
      <Card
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
      </Card>
      <AddNewsFormModal />
    </Fragment>
  );
}

export default NewsManagement;
