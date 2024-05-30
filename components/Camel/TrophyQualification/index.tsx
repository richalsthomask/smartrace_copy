import _ from "lodash";
import Buttons from "../../Buttons";
import NotFound from "../../NotFound";
import FilterForm from "./FilterForm";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import React, { Fragment, useEffect, useState } from "react";
import Popconfirm from "../../../components/CustomPopconfirm";
import {
  documentUploadFormToggler,
  documentViewerToggler,
  getCamelAgeList,
} from "../../../store/slices/commonSlice";
import TrophyQualificationFormModal from "./TrophyQualificationFormModal";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  trophyQualificationAdditionalColumns,
  trophyQualificationColumns,
} from "../../../lib/columns";
import {
  bulkDeleteTrophyQualification,
  deleteTrophyQualification,
  getTrophyQualifiedCamelList,
  trophyQualificationStatusUpdate,
} from "../../../store/slices/trophyQualificationSlice";
import DocumentUpload from "../../DocumentUpload";
import DocumentViewer from "../../DocumentViewer";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";

function TrophyQualification() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCamelAgeList({}) as any);
  }, [dispatch]);

  const {
    trophyQualifiedCamels,
    fetchingStatus,
    TotalRecords,
    filters: trophyQualifiedCamelFilters,
    statusUpdateLoader,
  } = useSelector((state: any) => state.trophyQualification);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedTrophyQualificationId, setSelectedTrophyQualificationId] =
    useState<any>(null);

  const deleteTrophyQualificationById = async (id: any) => {
    const resultAction = await dispatch(
      deleteTrophyQualification({ Id: id }) as any
    );
    if (deleteTrophyQualification.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:trophy_qualification_singl_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleTrophyQualifiedCamelStatus = async (camel: any) => {
    const resultAction = await dispatch(
      trophyQualificationStatusUpdate({ Id: camel?.IdLong }) as any
    );
    if (trophyQualificationStatusUpdate.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            camel?.Status === 1
              ? t("common:trophy_qualified_deactivate_success")
              : t("common:trophy_qualified_activate_success"),
          type: "success",
        })
      );
    }
  };

  const handleDocumentAddClick = (id: any) => {
    setSelectedTrophyQualificationId(id);
    dispatch(documentUploadFormToggler(true));
  };

  const handleDocumentViewerClick = (id: any) => {
    setSelectedTrophyQualificationId(id);
    dispatch(documentViewerToggler(true));
  };

  const [columns, setColumns] = useState(
    trophyQualificationColumns(
      t,
      router?.locale,
      router?.pathname,
      deleteTrophyQualificationById,
      handleTrophyQualifiedCamelStatus,
      statusUpdateLoader,
      handleDocumentAddClick,
      handleDocumentViewerClick
    )
  );

  useEffect(() => {
    if (!_.isEmpty(trophyQualifiedCamelFilters)) {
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
      getTrophyQualifiedCamelList({
        ...trophyQualifiedCamelFilters,
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const bulkDelete = async () => {
    const data = {
      BulkIds: _.join(selectedRowKeys, ";"),
    };
    const resultAction = await dispatch(
      bulkDeleteTrophyQualification(data) as any
    );
    if (bulkDeleteTrophyQualification.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:trophy_qualification_bulk_deleted_successfully"),
          type: "success",
        })
      );
    }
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
      <Card
        title={
          <CardTitle
            title={t("common:trophy_qualification_card_title")}
            subTitle={`${t("common:trophy_qualification_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={() => {}}
            additionalColumns={trophyQualificationAdditionalColumns(
              t,
              router?.locale
            )}
            additionalButtons={
              <Fragment>
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Delete"
                ) && selectedRowKeys.length > 0 ? (
                  <Popconfirm
                    placement="bottom"
                    description={t(
                      "common:trophy_qualification_bulk_delete_confirm_text"
                    )}
                    onConfirm={bulkDelete}
                    okText={t("common:popup_confirm_ok_text")}
                    cancelText={t("common:popup_confirm_cancel_text")}
                    loading={false}>
                    <Buttons.Button filled={false}>
                      {t("common:btn_text_bulk_delete")}
                    </Buttons.Button>
                  </Popconfirm>
                ) : null}
              </Fragment>
            }
          />
        }>
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : trophyQualifiedCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={trophyQualifiedCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { IdLong: any }) => row.IdLong}
            rowSelection={rowSelection}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <TrophyQualificationFormModal />
      <DocumentUpload
        keyValue={selectedTrophyQualificationId}
        docSource="CTQ"
      />
      <DocumentViewer
        keyValue={selectedTrophyQualificationId}
        docSource="AGC"
      />
    </Fragment>
  );
}

export default TrophyQualification;
