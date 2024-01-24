import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import {
  activateInActivateVideo,
  getVideoList,
  setSelectedVideo,
} from "../../../store/slices/videoSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import {
  newsColumns,
  videoAdditionalColumns,
  videoColumns,
} from "../../../lib/columns";
import AddVideoFormModal from "./AddVideoFormModal";
import _ from "lodash";

function Gallery() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    setFetchDataNow(true);
  }, []);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [fetchDataNow, setFetchDataNow] = useState(false);

  const { videoList, videoListStatus, TotalRecords } = useSelector(
    (state: any) => state.video
  );

  const handleEditVideo = (video: any) => {
    dispatch(setSelectedVideo(video));
    dispatch(formModalToggler(true));
  };

  const handleActiveInactiveVideo = async (video: any) => {
    const resultAction = await dispatch(
      activateInActivateVideo({ Id: video?.Id }) as any
    );
    if (activateInActivateVideo.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: video?.IsActive
            ? t("common:video_inactive_success")
            : t("common:video_active_success"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    videoColumns(t, router?.locale, handleEditVideo, handleActiveInactiveVideo)
  );

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = videoList.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `VideoList_${date}`, `Sheet`);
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
      getVideoList({
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  return (
    <Fragment>
      <Card
        title={
          <CardTitle title={t("common:gallery_card_title")} subTitle={false} />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={videoAdditionalColumns(t, router?.locale)}
            additionalButtons={false}
          />
        }
      >
        {videoListStatus === "loading" ? (
          <TableLoader />
        ) : videoList?.length < 1 ? (
          <NotFound description={t("common:no_video")} />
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
      <AddVideoFormModal />
    </Fragment>
  );
}

export default Gallery;
