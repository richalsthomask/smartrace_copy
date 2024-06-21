import { Col, Row } from "antd";
import React, { Fragment, useState } from "react";
import FilterForm from "./FilterForm";
import PreTestResultsList from "./PreTestResultsList";
import BloodTestResultUpdateFormModal from "./BloodTestResultUpdateFormModal";
import UrineTestResultUpdateFormModal from "./UrineTestResultUpdateFormModal";

function PreTestResults() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedPreTestResult, setSetSelectedPreTestResult] =
    useState<any>(null);

  return (
    <Fragment>
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <FilterForm />
        </Col>
        <Col span={24}>
          <PreTestResultsList
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
            setSetSelectedPreTestResult={setSetSelectedPreTestResult}
            selectedPreTestResult={selectedPreTestResult}
          />
        </Col>
      </Row>
      <BloodTestResultUpdateFormModal
        selectedPreTestResult={selectedPreTestResult}
      />
      <UrineTestResultUpdateFormModal
        selectedPreTestResult={selectedPreTestResult}
      />
    </Fragment>
  );
}

export default PreTestResults;
