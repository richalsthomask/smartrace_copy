import { Col, Row } from "antd";
import React, { Fragment, useState } from "react";
import FilterForm from "./FilterForm";
import LabResultsList from "./LabResultsList";
import BloodTestResultUpdateFormModal from "./BloodTestResultUpdateFormModal";
import UrineTestResultUpdateFormModal from "./UrineTestResultUpdateFormModal";
<<<<<<< HEAD
import BulkFineModal from "./BulkFineModal";
=======
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238

function LabResults() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLabResult, setSetSelectedLabResult] = useState<any>(null);

  return (
    <Fragment>
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <FilterForm />
        </Col>
        <Col span={24}>
          <LabResultsList
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            setSetSelectedLabResult={setSetSelectedLabResult}
          />
        </Col>
      </Row>
      <BloodTestResultUpdateFormModal selectedLabResult={selectedLabResult} />
      <UrineTestResultUpdateFormModal selectedLabResult={selectedLabResult} />
<<<<<<< HEAD
      <BulkFineModal />
=======
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
    </Fragment>
  );
}

export default LabResults;
