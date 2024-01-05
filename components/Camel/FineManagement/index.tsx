import { Col, Row } from "antd";
import React, { Fragment, useState } from "react";
import FilterForm from "./FilterForm";
import FineListContent from "./FineListContent";
import CreateFineFormModal from "./CreateFineFormModal";

function FineManagement() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <Fragment>
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <FilterForm />
        </Col>
        <Col span={24}>
          <FineListContent
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
          />
        </Col>
      </Row>
      <CreateFineFormModal />
    </Fragment>
  );
}

export default FineManagement;
