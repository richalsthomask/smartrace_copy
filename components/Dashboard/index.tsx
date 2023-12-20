import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { getDashBoardCount } from "../../store/slices/dashboardSlice";
import ContentHeader from "../ContentHeader";
import Inputs from "../Inputs";
import { Col, Row, Select } from "antd";
import DashboardCounts from "./DashboardCounts";
import BannedCamelRegistered from "./BannedCamelRegistered";
import BannedParticipantRegistered from "./BannedParticipantRegistered";

function DashboardContent() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [fetchDataNow, setFetchDataNow] = useState(false);

  useEffect(() => {
    dispatch(getDashBoardCount({ duration: 1 }) as any);
    setFetchDataNow(true);
    setTimeout(() => {
      setFetchDataNow(false);
    }, 1000);

    return clearTimeout("");
  }, [dispatch]);

  return (
    <Fragment>
      <ContentHeader
        title={t("common:dashboard_content_header_title")}
        subTitle={t("common:dashboard_content_header_sub_title")}
        buttonSectionChildren={
          <Inputs.Select
            customWidth="150px"
            defaultValue={1}
            onChange={(value: any) => {
              dispatch(getDashBoardCount({ duration: value }) as any);
            }}
          >
            <Select.Option value={1}>Today</Select.Option>
            <Select.Option value={7}>7 Days</Select.Option>
            <Select.Option value={30}>1 Month</Select.Option>
            <Select.Option value={90}>3 Months</Select.Option>
            <Select.Option value={180}>6 Months</Select.Option>
            <Select.Option value={365}>1 Year</Select.Option>
          </Inputs.Select>
        }
        breadCrumb={false}
        breadCrumbs={[]}
      />
      <DashboardCounts placeToShow="top" />
      <Row gutter={[16, 8]}>
        <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
          <BannedCamelRegistered
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            fetchDataNow={fetchDataNow}
          />
        </Col>
        <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
          <BannedParticipantRegistered
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            fetchDataNow={fetchDataNow}
          />
        </Col>
      </Row>
      <DashboardCounts placeToShow="bottom" />
    </Fragment>
  );
}

export default DashboardContent;
