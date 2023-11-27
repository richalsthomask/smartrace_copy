import { Col, Row } from "antd";
import React from "react";
import EventRaceRoundSelection from "./EventRaceRoundSelection";

function RaceResults() {
  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <EventRaceRoundSelection />
      </Col>
    </Row>
  );
}

export default RaceResults;
