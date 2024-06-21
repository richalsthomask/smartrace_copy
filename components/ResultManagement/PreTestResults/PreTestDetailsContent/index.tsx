import React, { Fragment } from "react";
import { useSelector } from "react-redux";
import { Col, Row } from "antd";
import DetailsSection from "./DetailsSection";

function PreTestDetailsContent() {
  const { preTestDetails } = useSelector((state: any) => state.preTestResult);

  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <DetailsSection />
      </Col>
    </Row>
  );
}

export default PreTestDetailsContent;
