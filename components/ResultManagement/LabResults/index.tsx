import { Col, Row } from "antd";
import React, { Fragment, useState } from "react";
import FilterForm from "./FilterForm";
import LabResultsList from "./LabResultsList";
import BloodTestResultUpdateFormModal from "./BloodTestResultUpdateFormModal";
import UrineTestResultUpdateFormModal from "./UrineTestResultUpdateFormModal";
import BulkFineModal from "./BulkFineModal";

function LabResults() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(100);
  const [selectedLabResult, setSetSelectedLabResult] = useState<any>(null);

  return (
    <Fragment>
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <FilterForm pageSize={pageSize} />
        </Col>
        <Col span={24}>
          <LabResultsList
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
            setSetSelectedLabResult={setSetSelectedLabResult}
            selectedLabResult={selectedLabResult}
          />
        </Col>
      </Row>
      <BloodTestResultUpdateFormModal selectedLabResult={selectedLabResult} />
      <UrineTestResultUpdateFormModal selectedLabResult={selectedLabResult} />
      <BulkFineModal />
    </Fragment>
  );
}

export default LabResults;
