import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { reRankAdditionalColumns, reRankColumns } from "../../../lib/columns";
import moment from "moment";
import { exportTableToExcel } from "../../../lib/exportUtils";
import _ from "lodash";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import {
  getResultListForRerank,
  revertReRank,
} from "../../../store/slices/reRankingSlice";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import {
  formModalToggler,
  formModalTwoToggler,
} from "../../../store/slices/commonSlice";
import Buttons from "../../Buttons";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";

function ReRankList({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  setSelectedReRankResult,
}: {
  currentPage: number;
  setCurrentPage: any;
  pageSize: number;
  setPageSize: any;
  setSelectedReRankResult: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handelReRank = (result: any) => {
    setSelectedReRankResult(result);
    dispatch(formModalToggler(true));
  };

  const handleBulkReRank = () => {
    dispatch(formModalTwoToggler(true));
  };

  const handelReRankRevert = async (payment: any) => {
    const resultAction = await dispatch(
      revertReRank({ Id: payment?.Id }) as any
    );
    if (revertReRank.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:re_rank_revert_success"),
          type: "success",
        })
      );
    }
  };

  const [columns, setColumns] = useState(
    reRankColumns(
      t,
      router?.locale,
      router?.pathname,
      handelReRank,
      handelReRankRevert
    )
  );

  const {
    resultListForReRank,
    resultListForReRankStatus,
    TotalRecords,
    filters,
    reRankProcessStatus,
  } = useSelector((state: any) => state.reRank);

  const handleExportClick = () => {
    var date = moment(new Date()).format("DDMMYYYYHHmm");
    const filteredData = resultListForReRank.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        const title = _.capitalize(column.title);
        acc[title] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(filteredData, `ReRankRaceResultList_${date}`, `Sheet`);
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  useEffect(() => {
    if (!_.isEmpty(filters)) {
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
      getResultListForRerank({
        beginIndex: beginIndex,
        endIndex: endIndex,
        ...filters,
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
    <Card
      title={
        <CardTitle title={t("common:re_ranking_card_title")} subTitle={false} />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={reRankAdditionalColumns(t, router?.locale)}
          additionalButtons={
            useCreateEditDeleteAccess(
              _.trimStart(router.pathname, "/"),
              "Edit"
            ) &&
            resultListForReRank?.length > 0 &&
            !reRankProcessStatus?.IsRunning ? (
              <Buttons.Button
                onClick={() => {
                  handleBulkReRank();
                }}>
                {t("common:button_text_bulk_re_rank")}
              </Buttons.Button>
            ) : null
          }
        />
      }>
      {resultListForReRankStatus === "loading" ? (
        <TableLoader />
      ) : resultListForReRank?.length < 1 ? (
        <NotFound description={t("common:no_re_rank")} />
      ) : (
        <Table
          columns={columns}
          dataSource={resultListForReRank}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { RegistrationId: any; RegistartionDetails: any }) =>
            row.RegistrationId ? row.RegistrationId : row.RegistartionDetails.Id
          }
          pagination={paginationConfig}
        />
      )}
    </Card>
  );
}

export default ReRankList;
