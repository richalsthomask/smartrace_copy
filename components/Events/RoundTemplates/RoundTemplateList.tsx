import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { roundsTemplateColumns } from "../../../lib/columns";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../../components/CustomTable";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  deleteRoundTemplateDetails,
  getTemplateDetailsByDetailId,
  getTemplateDetailsByTemplateId,
} from "../../../store/slices/eventsSlice";
import _ from "lodash";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import PopConfirmModal from "../../PopConfirmModal";

function RoundTemplateList({
  selectedTemplateId,
  setCurrentPage,
  currentPage,
  pageSize,
  setPageSize,
}: {
  selectedTemplateId: any;
  setCurrentPage: any;
  currentPage: any;
  pageSize: any;
  setPageSize: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { templateDetailList, templateDetailListStatus, TotalRecords } =
    useSelector((state: any) => state.events);

  const [recordToDelete, setRecordToDelete] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [confirmDeleteModalVisible, setConfirmDeleteModalVisible] =
    useState(false);

  useEffect(() => {
    if (selectedTemplateId) {
      fetchData();
    }
  }, [currentPage, pageSize]);

  const handleEditRound = (round: any) => {
    dispatch(formModalTwoToggler(true));
    dispatch(
      getTemplateDetailsByDetailId({
        templateDetailId: round?.Id,
      }) as any
    );
  };

  const handleDeleteRound = async (round: any) => {
    setRecordToDelete(round?.Id);
    setConfirmDeleteModalVisible(true);
  };

  const handleConfirmDeleteRound = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      deleteRoundTemplateDetails({ Id: recordToDelete }) as any
    );
    if (deleteRoundTemplateDetails.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:round_template_detail_delete_successfully"),
          type: "success",
        })
      );
      setBtnLoading(false);
      setConfirmDeleteModalVisible(false);
    }
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    const firstRound: any = _.head(templateDetailList);
    dispatch(
      getTemplateDetailsByTemplateId({
        beginIndex: beginIndex,
        endIndex: endIndex,
        templateId: firstRound?.TemplateId,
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
      <Card title={<CardTitle title="" subTitle={false} />}>
        {templateDetailListStatus === "loading" ? (
          <TableLoader />
        ) : templateDetailList?.length < 1 ? (
          <NotFound description={t("common:no_templates")} />
        ) : (
          <Table
            columns={roundsTemplateColumns(
              t,
              router?.locale,
              router?.pathname,
              handleEditRound,
              handleDeleteRound
            )}
            dataSource={templateDetailList}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { IdLong: any }) => row.IdLong}
            pagination={paginationConfig}
          />
        )}
      </Card>
      <PopConfirmModal
        open={confirmDeleteModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmDeleteModalVisible}
        onClick={() => {
          handleConfirmDeleteRound();
        }}
        message={t("common:rounds_delete_confirm_text")}
      />
    </Fragment>
  );
}

export default RoundTemplateList;
