import { Col, Row } from "antd";
import React, { Fragment, useState } from "react";
import FilterForm from "./FilterForm";
import PreTestResultsList from "./PreTestResultsList";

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
    </Fragment>
  );
}

export default PreTestResults;
