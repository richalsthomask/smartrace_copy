import React, { useEffect, useState } from "react";
import { Col, Row } from "antd";
import ParticipantSelector from "./ParticipantSelector";
import RacesList from "./RacesList";
import { useDispatch } from "react-redux";
import { getRaceListForRegistration } from "../../../store/slices/raceRegistrationSlice";
import RoundsList from "./RoundsList";
import CamelsList from "./CamelsList";

function RaceRegistration() {
  const dispatch = useDispatch();

  const [selectedRoundId, setSelectedRoundId] = useState<any>(null);
  const [selectedRaceId, setSelectedRaceId] = useState<any>(null);
  const [selectedParticipantId, setSelectedParticipantId] = useState<any>(null);
  const [isTrainer, setIsTrainer] = useState(false);

  useEffect(() => {
    dispatch(getRaceListForRegistration({}) as any);
  }, [dispatch]);

  return (
    <Row gutter={[16, 8]}>
      <Col span={24}>
        <ParticipantSelector
          setSelectedParticipantId={setSelectedParticipantId}
          setIsTrainer={setIsTrainer}
          selectedRoundId={selectedRoundId}
          isTrainer={isTrainer}
        />
      </Col>
      <Col span={24}>
        <RacesList
          setSelectedRaceId={setSelectedRaceId}
          selectedRaceId={selectedRaceId}
          setSelectedRoundId={setSelectedRoundId}
        />
      </Col>
      <Col span={12}>
        <RoundsList
          setSelectedRoundId={setSelectedRoundId}
          selectedRoundId={selectedRoundId}
          selectedParticipantId={selectedParticipantId}
          isTrainer={isTrainer}
        />
      </Col>
      <Col span={12}>
        <CamelsList
          selectedRoundId={selectedRoundId}
          selectedParticipantId={selectedParticipantId}
          isTrainer={isTrainer}
        />
      </Col>
    </Row>
  );
}

export default RaceRegistration;
