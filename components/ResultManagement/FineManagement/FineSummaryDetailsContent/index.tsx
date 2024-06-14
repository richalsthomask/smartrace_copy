import { Col, Row } from "antd";
import React from "react";
import LabResultSummary from "./LabResultSummary";
import FineDetails from "./FineDetails";
import PaymentDetails from "./PaymentDetails";
import Appointments from "./Appointments";
import { useSelector } from "react-redux";

function FineSummaryDetailsContent() {
  const { fineSummaryDetails, fineSummaryDetailsStatus } = useSelector(
    (state: any) => state.fine
  );

  return (
    <Row gutter={[16, 8]}>
      {fineSummaryDetails?.LabResultDetails ? (
        <Col span={24}>
          <LabResultSummary />
        </Col>
      ) : null}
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
