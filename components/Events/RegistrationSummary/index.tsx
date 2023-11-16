import FilterForm from "./FilterForm";
import React, { useState } from "react";
import RaceRegistrationList from "./RaceRegistrationList";
import QuickRegistrationFormModal from "./QuickRegistrationFormModal";

function RegistrationSummary() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRoundId, setSelectedRoundId] = useState(null);

  return (
    <div>
      <div
        style={{
          marginBottom: "10px",
        }}
      >
        <FilterForm setSelectedRoundId={setSelectedRoundId} />
      </div>
      <RaceRegistrationList
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        selectedRoundId={selectedRoundId}
      />
      <QuickRegistrationFormModal />
    </div>
  );
}

export default RegistrationSummary;
