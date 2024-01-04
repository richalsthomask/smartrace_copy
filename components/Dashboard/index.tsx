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
  const [currentPageP, setCurrentPageP] = useState(1);
  const [fetchDataNow, setFetchDataNow] = useState(false);

  useEffect(() => {
    dispatch(getDashBoardCount({ duration: 7 }) as any);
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
            defaultValue={7}
            onChange={(value: any) => {
              dispatch(getDashBoardCount({ duration: value }) as any);
            }}
          >
            <Select.Option value={1}>
              {t("common:dashboard_count_filter_label_today")}
            </Select.Option>
            <Select.Option value={7}>
              {t("common:dashboard_count_filter_label_7days")}
            </Select.Option>
            <Select.Option value={30}>
              {t("common:dashboard_count_filter_label_1month")}
            </Select.Option>
            <Select.Option value={90}>
              {t("common:dashboard_count_filter_label_3months")}
            </Select.Option>
            <Select.Option value={180}>
              {t("common:dashboard_count_filter_label_6months")}
            </Select.Option>
            <Select.Option value={365}>
              {t("common:dashboard_count_filter_label_1year")}
            </Select.Option>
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
            currentPageP={currentPageP}
            setCurrentPageP={setCurrentPageP}
            fetchDataNow={fetchDataNow}
          />
        </Col>
      </Row>
      <DashboardCounts placeToShow="bottom" />
    </Fragment>
  );
}

export default DashboardContent;
