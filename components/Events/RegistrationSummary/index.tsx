import FilterForm from "./FilterForm";
import React, { Fragment, useEffect, useState } from "react";
import RaceRegistrationList from "./RaceRegistrationList";
import QuickRegistrationFormModal from "./QuickRegistrationFormModal";
import QualifiedageFormModal from "./QualifiedMessageFormModal";
import DisqualifiedageFormModal from "./DisqualifiedMessageFormModal";
import { useDispatch, useSelector } from "react-redux";
import _ from "lodash";
import { getLocalizedStringByCode } from "../../../store/slices/commonSlice";
import { Alert } from "antd";
import { colors } from "../../../lib/constants";
import Image from "next/image";

function RegistrationSummary() {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRoundId, setSelectedRoundId] = useState(null);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [selectedRaceId, setSelectedRaceId] = useState(null);

  const { QualificationMessage, fetchingStatus } = useSelector(
    (state: any) => state.raceRegistrations
  );

  return (
    <div>
      <div
        style={{
          marginBottom: "10px",
        }}
      >
        {QualificationMessage ? (
          <Fragment>
            {fetchingStatus === "loading" ? (
              <div
                style={{
                  width: "100%",
                  height: "40px",
                  borderRadius: "8px",
                  backgroundColor: colors.LEADGLASS,
                  border: "1px solid",
                  borderColor: colors.BICYCLEYELLOW,
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src={require("../../../assets/images/count_loader.gif")}
                  alt="loader"
                  width="30"
                  height="30"
                />
              </div>
            ) : (
              <Alert
                style={{ marginBottom: "20px" }}
                message={QualificationMessage}
                type="warning"
              />
            )}
          </Fragment>
        ) : null}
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
