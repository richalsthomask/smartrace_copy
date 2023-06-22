import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import ExtraContent from "./ExtraContent";
import { TableLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import React, { Fragment, useState } from "react";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { searchCamelsColumns } from "../../../lib/columns";
import SelectParticipantAndCamel from "../SelectParticipantAndCamel";
import NotFound from "../../NotFound";

function SearchCamel() {
  const router = useRouter();
  const { t } = useTranslation();

  const [currentPage, setCurrentPage] = useState(1);

  const { camels, fetchingStatus } = useSelector((state: any) => state.camel);

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  return (
    <Fragment>
      <SelectParticipantAndCamel />
      <Card
        title={
          <CardTitle
            title={t("common:search_camels_card_title")}
            subTitle={`${t("common:search_camels_card_sub_title")}`}
          />
        }
        extra={<ExtraContent />}
      >
        {fetchingStatus === "loading" ? (
          <TableLoader />
        ) : camels?.length < 1 ? (
          <NotFound description={t("common:no_camels_found")} />
        ) : (
          <Table
            dataSource={camels}
            scroll={{ x: 1000 }}
            currentPage={currentPage}
            onChange={handleTableChange}
            rowKey={(row: { Id: any }) => row.Id}
            columns={searchCamelsColumns(t, router?.locale)}
          />
        )}
      </Card>
    </Fragment>
  );
}

export default SearchCamel;
