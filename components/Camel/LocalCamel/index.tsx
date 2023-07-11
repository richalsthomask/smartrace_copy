import NotFound from "../../NotFound";
import { useRouter } from "next/router";
import ExtraContent from "../ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import React, { Fragment, useState } from "react";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { useDispatch, useSelector } from "react-redux";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import {
  localCamelsAdditionalColumns,
  localCamelsColumns,
} from "../../../lib/columns";
import { deleteLocalCamels } from "../../../store/slices/localCamelSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import LocalCamelFormModal from "./LocalCamelFormModal";

function LocalCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);

  const deleteLocalCamelsById = async (id: any) => {
    const resultAction = await dispatch(deleteLocalCamels({ Id: id }) as any);
    if (deleteLocalCamels.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:local_camel_single_deleted_successfully"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    localCamelsColumns(t, router?.locale, deleteLocalCamelsById)
  );

  const {
    localCamels,
    fetchingStatus,
    TotalRecord,
    filters: bannedCamelFilters,
  } = useSelector((state: any) => state.localCamel);

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  return (
    <Fragment>
      <SelectParticipantAndCamel type="localcamel" />
      <Card
        title={
          <CardTitle
            title={t("common:local_camel_card_title")}
            subTitle={`${t("common:local_camel_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={() => {}}
            additionalColumns={localCamelsAdditionalColumns(t, router?.locale)}
            handleBulkDelete={undefined}
            additionalButtons={false}
            updateStatusClick={undefined}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : localCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={localCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
          />
        )}
      </Card>
      <LocalCamelFormModal />
    </Fragment>
  );
}

export default LocalCamel;
