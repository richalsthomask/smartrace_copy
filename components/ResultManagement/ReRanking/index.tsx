import { Col, Row } from "antd";
import React, { Fragment, useState } from "react";
import EventRaceRoundSelection from "./EventRaceRoundSelection";
import ReRankList from "./ReRankList";
import ReRankModal from "./ReRankModal";
import BulkReRankModal from "./BulkReRankModal";

function ReRanking() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReRankResult, setSelectedReRankResult] = useState<any>(null);

  return (
    <Fragment>
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <EventRaceRoundSelection />
        </Col>
        <Col span={24}>
          <ReRankList
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            setSelectedReRankResult={setSelectedReRankResult}
          />
        </Col>
      </Row>
      <ReRankModal selectedReRankResult={selectedReRankResult} />
      <BulkReRankModal />
    </Fragment>
  );
}

export default ReRanking;
