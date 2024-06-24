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
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRoundId, setSelectedRoundId] = useState(null);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [selectedRaceId, setSelectedRaceId] = useState(null);
  const [messageCount, setMessageCount] = useState(0);
  const [messageTemplate, setMessageTemplate] = useState<any>(null);

  const { raceRegistrations, fetchingStatus, TotalRecords, filters } =
    useSelector((state: any) => state.raceRegistrations);
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  useEffect(() => {
    if (
      fetchingStatus === "succeeded" &&
      raceRegistrations?.length > 0 &&
      selectedRoundId
    ) {
      const TrophyQualificationRequired =
        _.filter(
          raceRegistrations,
          (raceRegister) => raceRegister?.IsTrophyQualified
        )?.length > 0;
      if (TrophyQualificationRequired) {
        if (
          _.filter(
            raceRegistrations,
            (raceRegister) => !raceRegister?.IsTrophyQualified
          )?.length > 0
        ) {
          const MessageCount =
            raceRegistrations[0]?.Round?.TrophyQuaMessageCount;
          if (MessageCount > 0) {
            dispatch(
              getLocalizedStringByCode({
                resourceCode: "SMR_RCS_RGS_MSG_ALREADY_SEND",
              }) as any
            );
            setMessageCount(MessageCount);
          }
        }
      }
    }
  }, [fetchingStatus, raceRegistrations, selectedRoundId, ,]);

  useEffect(() => {
    if (localizedStringByCodeStatus === "succeeded" && localizedStringByCode) {
      const messageTemplate = localizedStringByCode;
      const message = messageTemplate.replace("#MessageCount#", messageCount);
      console.log("message", message);
      setMessageTemplate(message);
    }
  }, [localizedStringByCode, localizedStringByCodeStatus]);

  console.log("localizedStringByCode", localizedStringByCode);
  return (
    <div>
      <div
        style={{
          marginBottom: "10px",
        }}>
        {messageCount > 0 ? (
          <Fragment>
            {localizedStringByCodeStatus === "loading" ? (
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
                }}>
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
                message={messageTemplate}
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
