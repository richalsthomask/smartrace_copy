import { Col, Row } from "antd";
import React, { useState } from "react";
import EventRaceSelection from "./EventRaceSelection";
import ResultSummaryList from "./ResultSummaryList";

function ResultsSummary() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <EventRaceSelection />
      </Col>
      <Col span={24}>
        <ResultSummaryList
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
        />
      </Col>
    </Row>
  );
}

export default ResultsSummary;
