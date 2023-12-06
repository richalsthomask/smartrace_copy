import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  labResultAdditionalColumns,
  labResultColumns,
} from "../../../lib/columns";
import {
  getLabResultList,
  getLabSubstanceListByType,
} from "../../../store/slices/labResultSlice";
import { ITEMS_PER_PAGE } from "../../../lib/constants";
import { exportTableToExcel } from "../../../lib/exportUtils";
import moment from "moment";
import _ from "lodash";
import Card from "../../../components/CustomCard";
import Table from "../../../components/CustomTable";
import CardTitle from "../../CustomCard/CardTitle";
import ExtraContent from "../../Camel/ExtraContent";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import {
<<<<<<< HEAD
  formModalThreeToggler,
  formModalToggler,
  formModalTwoToggler,
} from "../../../store/slices/commonSlice";
import { Space } from "antd";
import Buttons from "../../Buttons";
=======
  formModalToggler,
  formModalTwoToggler,
} from "../../../store/slices/commonSlice";
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238

function LabResultsList({
  currentPage,
  setCurrentPage,
  setSetSelectedLabResult,
}: {
  currentPage: number;
  setCurrentPage: any;
  setSetSelectedLabResult: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleBloodTest = async (result: any) => {
    setSetSelectedLabResult(result);
    dispatch(formModalToggler(true));
    dispatch(
      getLabSubstanceListByType({
        labSubstanceType: 1,
      }) as any
    );
  };

  const handleUrineTest = async (result: any) => {
    setSetSelectedLabResult(result);
    dispatch(formModalTwoToggler(true));
    dispatch(
      getLabSubstanceListByType({
        labSubstanceType: 2,
      }) as any
    );
  };

  const handleTestNoClick = (LabResultId: any) => {
    router.push({
      pathname: "/ResultManagement/LabResults/[LabResultId]",
      query: { LabResultId: LabResultId },
    });
  };

<<<<<<< HEAD
  const handleBulkFine = () => {
    dispatch(formModalThreeToggler(true));
  };

=======
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
  const [columns, setColumns] = useState(
    labResultColumns(
      t,
      router?.locale,
      handleBloodTest,
      handleUrineTest,
      handleTestNoClick
    )
  );

  const { labResults, labResultsStatus, TotalRecords, filters } = useSelector(
    (state: any) => state.labResult
  );

  const handleExportClick = () => {
    var date = moment(new Date()).format("YYYYMMDDHHmmss");
    const filteredData = labResults.map((item: { [x: string]: any }) =>
      columns.reduce((acc: any, column: any) => {
        const dataIndex = column.dataIndex;
        acc[dataIndex] = item[dataIndex];
        return acc;
      }, {})
    );
    exportTableToExcel(
      filteredData,
      `Result-Management-${date}`,
      `Lab-Result-List-${date}`
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };
  console.log("filters", filters);
  useEffect(() => {
    if (!_.isEmpty(filters)) {
      fetchData();
    }
  }, [currentPage]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getLabResultList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        ...filters,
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
    <Card
      title={
        <CardTitle
          title={t("common:lab_results_card_title")}
          subTitle={false}
        />
      }
      extra={
        <ExtraContent
          columns={columns}
          setColumns={setColumns}
          handleExportClick={handleExportClick}
          additionalColumns={labResultAdditionalColumns(t, router?.locale)}
<<<<<<< HEAD
          additionalButtons={
            <Space>
              <Buttons.Button onClick={() => {}}>
                {t("common:button_text_print_lab_failed_reports")}
              </Buttons.Button>
              {labResults?.length > 0 ? (
                <Buttons.Button onClick={() => {}}>
                  {t("common:button_text_pass_all")}
                </Buttons.Button>
              ) : null}
              {labResults?.length > 0 ? (
                <Buttons.Button onClick={() => handleBulkFine()}>
                  {t("common:button_text_bulk_fine")}
                </Buttons.Button>
              ) : null}
              <Buttons.Download onClick={() => {}}>
                {t("common:button_text_download_failed_result")}
              </Buttons.Download>
            </Space>
          }
=======
          additionalButtons={false}
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
        />
      }
    >
      {labResultsStatus === "loading" ? (
        <TableLoader />
      ) : labResults?.length < 1 ? (
        <NotFound description={t("common:no_lab_results")} />
      ) : (
        <Table
          columns={columns}
          dataSource={labResults}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={paginationConfig}
        />
      )}
    </Card>
  );
}

export default LabResultsList;
