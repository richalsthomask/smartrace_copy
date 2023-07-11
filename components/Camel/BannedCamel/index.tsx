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
import BannedCamelFormModal from "./BannedCamelFormModal";
import BannedCamelEditFormModal from "./BannedCamelEditFormModal";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import { getBanTransactionById } from "../../../store/slices/bannedCamelSlice";
import {
  bannedCamelsAdditionalColumns,
  bannedCamelsColumns,
} from "../../../lib/columns";
import {
  formModalTwoToggler,
  getBanTransactionReason,
} from "../../../store/slices/commonSlice";

function BannedCamel() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleBannedCamelIdClick = (id: any) => {
    dispatch(
      getBanTransactionById({
        banTransactionId: id,
      }) as any
    );
    dispatch(getBanTransactionReason({}) as any);
    dispatch(formModalTwoToggler(true));
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [columns, setColumns] = useState(
    bannedCamelsColumns(t, router?.locale, handleBannedCamelIdClick)
  );

  const {
    bannedCamels,
    fetchingStatus,
    TotalRecord,
    filters: bannedCamelFilters,
  } = useSelector((state: any) => state.bannedCamel);

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  return (
    <Fragment>
      <SelectParticipantAndCamel type="bannedcamel" />
      <Card
        title={
          <CardTitle
            title={t("common:banned_camel_card_title")}
            subTitle={`${t("common:banned_camel_card_sub_title")}`}
          />
        }
        extra={
          <ExtraContent
            columns={columns}
            setColumns={setColumns}
            handleExportClick={() => {}}
            additionalColumns={bannedCamelsAdditionalColumns(t, router?.locale)}
            handleBulkDelete={undefined}
            additionalButtons={false}
            updateStatusClick={undefined}
          />
        }
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : bannedCamels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            columns={columns}
            dataSource={bannedCamels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
          />
        )}
      </Card>
      <BannedCamelFormModal />
      <BannedCamelEditFormModal />
    </Fragment>
  );
}

export default BannedCamel;
