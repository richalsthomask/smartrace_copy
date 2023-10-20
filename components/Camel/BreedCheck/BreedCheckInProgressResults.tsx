import { useRouter } from "next/router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { camelAgeBreedCheckInProgressResultsColumns } from "../../../lib/columns";
import Card from "../../CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../CustomTable";

function BreedCheckInProgressResults() {
  const router = useRouter();
  const { t } = useTranslation();

  const {
    ageBreedCheckInProgressResults,
    ageBreedCheckInProgressResultsFetchingStatus,
  } = useSelector((state: any) => state.ageBreedCheck);

  const [columns, setColumns] = useState(
    camelAgeBreedCheckInProgressResultsColumns(t, router?.locale)
  );

  return (
    <Card
      title={
        <CardTitle
          title={t("common:age_check_inprogress_results_card_title")}
          subTitle={`${t(
            "common:age_check_inprogress_results_card_sub_title"
          )}`}
        />
      }
    >
      {ageBreedCheckInProgressResultsFetchingStatus === "loading" ? (
        <TableLoader />
      ) : ageBreedCheckInProgressResults?.length < 1 ? (
        <NotFound description={t("common:no_breed_check_inprogress_results")} />
      ) : (
        <Table
          columns={columns}
          dataSource={ageBreedCheckInProgressResults}
          scroll={{ x: 1000 }}
          // currentPage={currentPage}
          // onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={false}
        />
      )}
    </Card>
  );
}

export default BreedCheckInProgressResults;
