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
import DevExpressTable from "../../devExpressTable/Table";
import { TableBlackText, TableGreyText } from "../../Titles";
import { No, Yes } from "../../Statuses";
import { Space } from "antd";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import Icons from "../../Icons";
import Tooltip from "../../CustomTooltip";
import Popconfirm from "../../CustomPopconfirm";
import Buttons from "../../Buttons";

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
        beginIndex: "",
        endIndex: "",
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
      <DevExpressTable
        data={templateDetailList?.map(
          (val: { [x: string]: any; IsActive: boolean }) => ({
            ...val,
            IsSelfTrainedLabel: val.IsSelfTrained
              ? t("statuses_text_yes")
              : t("statuses_text_no"),
            IsLocalCamelLabel: val.IsLocalCamel
              ? t("statuses_text_yes")
              : t("statuses_text_no"),
            IsPublicOnlyLabel: val.IsPublicOnly
              ? t("statuses_text_yes")
              : t("statuses_text_no"),
          })
        )}
        loading={templateDetailListStatus === "loading"}
        emptyTableMessage={t("common:no_templates")}
        tableTitle={t("common:bread_crumb_title_round_templates")}
        tableSubTitle={false}
        enableButtons={false}
        columns={[
          {
            label: t("common:rounds_table_column_RoundEN"),
            value: "RoundNameE",
          },
          {
            label: t("common:rounds_table_column_RoundAR"),
            value: "RoundNameA",
          },
          {
            label: t("common:rounds_table_column_SerailNumber"),
            value: "SerailNumber",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:rounds_table_column_CategoryName"),
            value: "CategoryName",
            cellRender: (cellData: any) => (
              <TableGreyText>{cellData.text || "-"}</TableGreyText>
            ),
          },
          {
            label: t("common:rounds_table_column_GenderName"),
            value: "GenderName",
            cellRender: (cellData: any) => (
              <TableBlackText noWrap={false}>
                {cellData.text || "-"}
              </TableBlackText>
            ),
          },
          {
            label: t("common:rounds_table_column_IsSelfTrained"),
            value: "IsSelfTrainedLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsSelfTrained ? <Yes /> : <No />,
          },
          {
            label: t("common:rounds_table_column_IsLocalCamel"),
            value: "IsLocalCamelLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsLocalCamel ? <Yes /> : <No />,
          },
          {
            label: t("common:rounds_table_column_IsPublicOnly"),
            value: "IsPublicOnlyLabel",
            alignment: "center",
            cellRender: (cellData: any) =>
              cellData?.data?.IsPublicOnly ? <Yes /> : <No />,
          },
          {
            label: "",
            value: "action",
            allowFiltering: false,
            cellRender: (cellData: any) => (
              <Space size={"middle"}>
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Edit"
                ) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_edit")}
                  >
                    <Buttons.Ghost
                      onClick={() => {
                        handleEditRound(cellData?.data);
                      }}
                    >
                      <Icons.EditTwo />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
                {useCreateEditDeleteAccess(
                  _.trimStart(router?.pathname, "/"),
                  "Delete"
                ) ? (
                  <Tooltip
                    placement="top"
                    title={t("common:table_tooltip_delete")}
                  >
                    <Buttons.Ghost
                      onClick={() => handleDeleteRound(cellData?.data)}
                    >
                      <Icons.Trash />
                    </Buttons.Ghost>
                  </Tooltip>
                ) : null}
              </Space>
            ),
          },
        ]}
      />
      {/* <Card title={<CardTitle title="" subTitle={false} />}>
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
      </Card> */}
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
