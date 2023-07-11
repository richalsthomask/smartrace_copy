import _ from "lodash";
import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import React, { Fragment, useState } from "react";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import QualificationFormModal from "./QualificationFormModal";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  bulkDeleteQualification,
  deleteQualification,
} from "../../../store/slices/qualificationSlice";
import {
  qualificationCamelsAdditionalColumns,
  qualificationCamelsColumns,
} from "../../../lib/columns";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import UpdateStatusFormModal from "./UpdateStatusFormModal";

function Qualification() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);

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

  const [columns, setColumns] = useState(
    qualificationCamelsColumns(t, router?.locale, deleteQualificationById)
  );
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const {
    qualificationCamels,
    fetchingStatus,
    TotalRecord,
    filters: qualificationFilters,
  } = useSelector((state: any) => state.qualification);

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    console.log("selectedRowKeys changed: ", newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };

  console.log("qualificationCamels", qualificationCamels);
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const bulkDelete = async () => {
    console.log("bulkDeleteIds inside fun", selectedRowKeys);
    const data = {
      BulkIds: _.join(selectedRowKeys, ","),
    };
    console.log("data budl de", data);
    // return;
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

  const updateStatusClick = () => {
    dispatch(formModalTwoToggler(true));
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
            handleExportClick={() => {}}
            additionalColumns={qualificationCamelsAdditionalColumns(
              t,
              router?.locale
            )}
            handleBulkDelete={bulkDelete}
            additionalButtons={true}
            updateStatusClick={updateStatusClick}
          />
        }
      >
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
          />
        )}
      </Card>
      <QualificationFormModal />
      <UpdateStatusFormModal selectedRowKeys={selectedRowKeys} />
    </Fragment>
  );
}

export default Qualification;
