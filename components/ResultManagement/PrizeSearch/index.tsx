import { Col, Row } from "antd";
import React, { useState } from "react";
import FilterForm from "./FilterForm";
import ContentList from "./ContentList";

function PrizeSearch() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <FilterForm />
      </Col>
      <Col span={24}>
        <ContentList
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
        />
      </Col>
    </Row>
  );
}

export default PrizeSearch;
