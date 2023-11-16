import React, { useState } from "react";
import FilterForm from "./FilterForm";
import CancelledRaceRegistrationList from "./CancelledRaceRegistrationList";

function CancelledRegistrations() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div>
      <div
        style={{
          marginBottom: "10px",
        }}
      >
        <FilterForm />
      </div>
      <CancelledRaceRegistrationList
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default CancelledRegistrations;
