import { Card } from "antd";
import Icons from "../../Icons";
import { useRouter } from "next/router";
import RacesContent from "./RacesContent";
import { StepButton, TabButtonSection } from "../style";
import RoundsContent from "./RoundsContent";
import EventsContent from "./EventsContent";
import { useTranslation } from "react-i18next";
import React, { Fragment, useState } from "react";
import AddRaceFormModal from "./AddRaceFormModal";
import AddEventFormModal from "./AddEventFormModal";
import AddRoundFormModal from "./AddRoundFormModal";

function EventsManagement() {
  const { t } = useTranslation();
  const { locale } = useRouter();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [selectedRace, setSelectedRace] = useState<any>(null);
  const [isRaceTabActive, setIsRaceTabActive] = useState(false);
  const [isRoundTabActive, setIsRoundTabActive] = useState(false);
  const [raceViewMode, setRaceViewMode] = useState(false);
  const [roundViewMode, setRoundViewMode] = useState(false);

  return (
    <Fragment>
      <TabButtonSection>
        <StepButton
          active={!isRaceTabActive}
          filled={!isRaceTabActive}
          onClick={() => {
            setIsRaceTabActive(false);
            setIsRoundTabActive(false);
          }}
        >
          {isRaceTabActive
            ? locale === "ar"
              ? selectedEvent?.EventsNameA
              : selectedEvent?.EventsNameE
            : t("common:events_management_tab_title_event")}
        </StepButton>
        {isRaceTabActive ? (
          <Fragment>
            <div
              style={{
                padding: "0px 10px 0px 10px",
              }}
            >
              <Icons.FaCaretRight />
            </div>
            <StepButton
              active={!isRoundTabActive}
              filled={!isRoundTabActive}
              onClick={() => {
                setIsRoundTabActive(false);
              }}
            >
              {isRoundTabActive
                ? locale === "ar"
                  ? selectedRace?.RaceNameA
                  : selectedRace?.RaceNameE
                : t("common:events_management_tab_title_race")}
            </StepButton>
          </Fragment>
        ) : null}
        {isRoundTabActive ? (
          <Fragment>
            <Icons.FaCaretRight />
            <StepButton active={isRoundTabActive}>
              {t("common:events_management_tab_title_round")}
            </StepButton>
          </Fragment>
        ) : null}
      </TabButtonSection>
      <Card bodyStyle={{ padding: 0 }}>
        {isRoundTabActive ? (
          <RoundsContent
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
            selectedRace={selectedRace}
            setRoundViewMode={setRoundViewMode}
          />
        ) : isRaceTabActive ? (
          <RacesContent
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
            setIsRoundTabActive={setIsRoundTabActive}
            setSelectedRace={setSelectedRace}
            selectedEvent={selectedEvent}
            setRaceViewMode={setRaceViewMode}
          />
        ) : (
          <EventsContent
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
            setIsRaceTabActive={setIsRaceTabActive}
            setSelectedEvent={setSelectedEvent}
          />
        )}
      </Card>
      <AddEventFormModal setCurrentPage={setCurrentPage} />
      <AddRaceFormModal
        setCurrentPage={setCurrentPage}
        selectedEvent={selectedEvent}
        raceViewMode={raceViewMode}
      />
      <AddRoundFormModal
        setCurrentPage={setCurrentPage}
        selectedRace={selectedRace}
        roundViewMode={roundViewMode}
      />
    </Fragment>
  );
}

export default EventsManagement;
