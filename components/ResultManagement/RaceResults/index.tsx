import { Col, Row } from "antd";
import React, { Fragment, useState } from "react";
import EventRaceRoundSelection from "./EventRaceRoundSelection";
import RaceResultList from "./RaceResultList";
import UpdateResultFormModal from "./UpdateResultFormModal";

function RaceResults() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <Fragment>
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <EventRaceRoundSelection />
        </Col>
        <Col span={24}>
          <RaceResultList
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </Col>
      </Row>
      <UpdateResultFormModal />
    </Fragment>
  );
}

export default RaceResults;
