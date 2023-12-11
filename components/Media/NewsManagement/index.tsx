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
} from "../../../store/slices/newsSlice";

function NewsManagement() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  const [currentPage, setCurrentPage] = useState(1);
  const [fetchDataNow, setFetchDataNow] = useState(false);
  const [selectedNews, setSelectedNews] = useState<any>(null);

  const { videoList, videoListStatus, TotalRecords } = useSelector(
    (state: any) => state.news
  );

  const handleEditNews = (news: any) => {
    setSelectedNews(news);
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
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = videoList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Media-Management-${date}`,
      `News-List-${date}`
    );
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: ITEMS_PER_PAGE,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
  };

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
        {videoListStatus === "loading" ? (
          <TableLoader />
        ) : videoList?.length < 1 ? (
          <NotFound description={t("common:no_news")} />
        ) : (
          <Table
            columns={columns}
            dataSource={videoList}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <AddNewsFormModal selectedNews={selectedNews} />
    </Fragment>
  );
}

export default NewsManagement;
