import { Col, Row } from "antd";
import React from "react";
import FineDetails from "./FineDetails";
import PaymentDetails from "./PaymentDetails";

function FineSummaryDetailsContent() {
  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <FineDetails />
      </Col>
      <Col span={24}>
        <PaymentDetails />
      </Col>
    </Row>
  );
}

export default FineSummaryDetailsContent;
