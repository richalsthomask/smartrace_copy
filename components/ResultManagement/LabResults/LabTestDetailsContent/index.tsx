import React, { Fragment } from "react";
import DetailsSection from "./DetailsSection";
import FineSection from "./FineSection";
import { useSelector } from "react-redux";
import { Col, Row } from "antd";

function LabTestDetailsContent() {
  const { labTestDetails } = useSelector((state: any) => state.labResult);

  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <DetailsSection />
      </Col>
      {labTestDetails?.BloodTestResult === 3 ||
      labTestDetails?.UrineTestResult === 3 ? (
        <Col span={24}>
          <FineSection />
        </Col>
      ) : null}
    </Row>
  );
}

export default LabTestDetailsContent;
