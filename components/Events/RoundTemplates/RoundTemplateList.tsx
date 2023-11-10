import React, { useEffect, useState } from "react";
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
import { getTemplateDetailsByTemplateId } from "../../../store/slices/eventsSlice";
import _ from "lodash";

function RoundTemplateList({
  selectedTemplateId,
}: {
  selectedTemplateId: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { templateDetailList, templateDetailListStatus, TotalRecords } =
    useSelector((state: any) => state.events);

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (selectedTemplateId) {
      fetchData();
    }
  }, [currentPage]);

  const handleEditRound = (round: any) => {};

  const handleDeleteRound = async (round: any) => {};

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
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
    pageSize: ITEMS_PER_PAGE,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
  };

  return (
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
  );
}

export default RoundTemplateList;
