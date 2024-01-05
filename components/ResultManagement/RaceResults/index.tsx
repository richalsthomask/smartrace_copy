import { Col, Row } from "antd";
import React, { Fragment, useState } from "react";
import EventRaceRoundSelection from "./EventRaceRoundSelection";
import RaceResultList from "./RaceResultList";
import UpdateResultFormModal from "./UpdateResultFormModal";
import SwapRegistrationFormModal from "./SwapRegistrationFormModal";

function RaceResults() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRound, setSelectedRound] = useState<any>(null);
  const [selectedRaceId, setSelectedRaceId] = useState<any>(null);
  const [selectedEventId, setSelectedEventId] = useState<any>(null);
  const [selectedRaceResult, setSelectedRaceResult] = useState<any>(null);

  return (
    <Fragment>
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <EventRaceRoundSelection
            setSelectedRound={setSelectedRound}
            setSelectedEventId={setSelectedEventId}
            setSelectedRaceId={setSelectedRaceId}
          />
        </Col>
        <Col span={24}>
          <RaceResultList
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
            setSelectedRaceResult={setSelectedRaceResult}
          />
        </Col>
      </Row>
      <UpdateResultFormModal selectedRaceResult={selectedRaceResult} />
      <SwapRegistrationFormModal
        selectedRound={selectedRound}
        selectedEventId={selectedEventId}
        selectedRaceId={selectedRaceId}
      />
    </Fragment>
  );
}

export default RaceResults;
