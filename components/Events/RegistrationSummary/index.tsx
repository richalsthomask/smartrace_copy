import FilterForm from "./FilterForm";
import React, { useState } from "react";
import RaceRegistrationList from "./RaceRegistrationList";
import QuickRegistrationFormModal from "./QuickRegistrationFormModal";
import QualifiedageFormModal from "./QualifiedMessageFormModal";
import DisqualifiedageFormModal from "./DisqualifiedMessageFormModal";

function RegistrationSummary() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRoundId, setSelectedRoundId] = useState(null);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [selectedRaceId, setSelectedRaceId] = useState(null);

  return (
    <div>
      <div
        style={{
          marginBottom: "10px",
        }}>
        <FilterForm
          setSelectedRoundId={setSelectedRoundId}
          setSelectedEventId={setSelectedEventId}
          setSelectedRaceId={setSelectedRaceId}
        />
      </div>
      <RaceRegistrationList
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
        selectedRoundId={selectedRoundId}
        selectedEventId={selectedEventId}
        selectedRaceId={selectedRaceId}
      />
      <QuickRegistrationFormModal selectedRoundId={selectedRoundId} />
      <QualifiedageFormModal selectedRoundId={selectedRoundId} />
      <DisqualifiedageFormModal selectedRoundId={selectedRoundId} />
    </div>
  );
}

export default RegistrationSummary;
