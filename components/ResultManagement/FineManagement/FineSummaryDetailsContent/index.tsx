import { Col, Row } from "antd";
import React from "react";
import LabResultSummary from "./LabResultSummary";
import FineDetails from "./FineDetails";
import PaymentDetails from "./PaymentDetails";
import Appointments from "./Appointments";

function FineSummaryDetailsContent() {
  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <LabResultSummary />
      </Col>
      <Col span={24}>
        <FineDetails />
      </Col>
      <Col span={24}>
        <PaymentDetails />
      </Col>
      <Col span={24}>
        <Appointments />
      </Col>
    </Row>
  );
}

export default FineSummaryDetailsContent;
