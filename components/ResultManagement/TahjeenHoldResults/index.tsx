import { Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import TahjeenHoldResultList from "./TahjeenHoldResultList";
import { useDispatch } from "react-redux";
import { getTahjeenHoldPrizeForValidation } from "../../../store/slices/tahjeenHoldResultSlice";

function TahjeenHoldResults() {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    fetchData();
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getTahjeenHoldPrizeForValidation({
        beginIndex: "",
        endIndex: "",
      }) as any
    );
  };

  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <TahjeenHoldResultList
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          fetchData={fetchData}
        />
      </Col>
    </Row>
  );
}

export default TahjeenHoldResults;
