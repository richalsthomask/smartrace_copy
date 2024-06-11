import _ from "lodash";
import Buttons from "../../Buttons";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import UpdateStatusFormModal from "./UpdateStatusFormModal";
import React, { Fragment, useEffect, useState } from "react";
import QualificationFormModal from "./QualificationFormModal";
import Popconfirm from "../../../components/CustomPopconfirm";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  qualificationCamelsAdditionalColumns,
  qualificationCamelsColumns,
} from "../../../lib/columns";
import {
  bulkDeleteQualification,
  deleteQualification,
  getQualifiedCamelList,
  qualificationStatusUpdate,
} from "../../../store/slices/qualificationSlice";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";

function Qualification() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const deleteQualificationById = async (id: any) => {
    const resultAction = await dispatch(deleteQualification({ Id: id }) as any);
    if (deleteQualification.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:qualification_single_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleQualifiedCamelStatus = async (camel: any) => {
    const resultAction = await dispatch(
      qualificationStatusUpdate({ Id: camel?.Id }) as any
    );
    if (qualificationStatusUpdate.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            camel?.Status === 1
              ? t("common:qualification_camel_deactivate_success")
              : t("common:qualification_camel_activate_success"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    qualificationCamelsColumns(
      t,
      router?.locale,
      router.pathname,
      deleteQualificationById,
      handleQualifiedCamelStatus
    )
  );
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const {
    qualificationCamels,
    fetchingStatus,
    TotalRecords,
    filters: qualificationFilters,
  } = useSelector((state: any) => state.qualification);

  useEffect(() => {
    if (!_.isEmpty(qualificationFilters)) {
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
      getQualifiedCamelList({
        ...qualificationFilters,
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
      BulkIds: _.join(selectedRowKeys, ","),
    };
    const resultAction = await dispatch(bulkDeleteQualification(data) as any);
    if (bulkDeleteQualification.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:qualification_bulk_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = qualificationCamels.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `QualifiedCamels_${date}`, `Sheet`);
  };

  const updateStatusClick = () => {
    dispatch(formModalTwoToggler(true));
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
      <SelectParticipantAndCamel type="qualification" />
      <Card
        title={
          <CardTitle
            title={t("common:qualification_card_title")}
            subTitle={`${t("common:qualification_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={handleExportClick}
            additionalColumns={qualificationCamelsAdditionalColumns(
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
                      "common:qualification_bulk_deleted_confirm_text"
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
                {useCreateEditDeleteAccess(
                  _.trimStart(router.pathname, "/"),
                  "Edit"
                ) && selectedRowKeys.length > 0 ? (
                  <Buttons.Button filled={false} onClick={updateStatusClick}>
                    {t("common:btn_text_update_status")}
                  </Buttons.Button>
                ) : null}
              </Fragment>
            }
          />
        }>
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : qualificationCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={qualificationCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            rowSelection={rowSelection}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <QualificationFormModal />
      <UpdateStatusFormModal selectedRowKeys={selectedRowKeys} />
    </Fragment>
  );
}

export default Qualification;
