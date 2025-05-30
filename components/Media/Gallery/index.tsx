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
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText } from "../../Titles";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import Icons from "../../Icons";
import Buttons from "../../Buttons";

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
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  return (
    <Fragment>
      <DevExpressTable
        data={videoList?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            IsActiveLabel: val.IsActive
              ? t("common:table_tooltip_active")
              : t("common:table_tooltip_inactive"),
          })
        )}
        loading={videoListStatus === "loading"}
        emptyTableMessage={t("common:no_video")}
        tableTitle={t("common:gallery_card_title")}
        tableSubTitle={false}
        columns={[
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
            label: t("common:trophy_qualification_table_column_Race"),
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
            label: t("common:trophy_qualification_table_column_Round"),
            value: router?.locale === "ar" ? "RoundNameA" : "RoundNameE",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text ||
                  cellData?.data?.RoundNameE ||
                  cellData?.data?.RoundNameA ||
                  "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:video_table_column_VideoURL"),
            value: "VideoURL",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:video_table_column_VideoDecsription"),
            value: "VideoDecsription",
            cellRender: (cellData: any) => (
              <TableBlackText
                noWrap={false}
                // style={{
                //   maxWidth: "5000px",
                //   wordBreak: "break-word",
                //   whiteSpace: "normal",
                // }}
              >
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:video_table_column_Winner"),
            value: "Winner",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:video_table_column_Winningcamel"),
            value: "Winningcamel",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:video_table_column_Duration"),
            value: "Duration",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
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
                    description={t("common:video_inactive_confirm_text")}
                    onConfirm={() => {
                      handleActiveInactiveVideo(cellData?.data);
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
                    description={t("common:video_active_confirm_text")}
                    onConfirm={() => {
                      handleActiveInactiveVideo(cellData?.data);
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
                    handleEditVideo(cellData?.data);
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
      </Card> */}
      <AddVideoFormModal />
    </Fragment>
  );
}

export default Gallery;
