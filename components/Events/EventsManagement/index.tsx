import { Card, Skeleton } from "antd";
import React, { Fragment, useState } from "react";
import { TabTitle } from "../../Titles";
import EventsContent from "./EventsContent";
import { useTranslation } from "react-i18next";
import Tab from "../../../components/CustomTab";
import { useDispatch } from "react-redux";
import { TabButtonSection } from "../style";
import Buttons from "../../Buttons";
import { useRouter } from "next/router";
import RoundsContent from "./RoundsContent";
import RacesContent from "./RacesContent";
import AddEventFormModal from "./AddEventFormModal";
import AddRaceFormModal from "./AddRaceFormModal";
import AddRoundFormModal from "./AddRoundFormModal";

function EventsManagement() {
  const { t } = useTranslation();
  const { locale } = useRouter();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [selectedRace, setSelectedRace] = useState<any>(null);
  const [activeTabKey, setActiveTabKey] = useState<string>("1");
  const [isRaceTabActive, setIsRaceTabActive] = useState(false);
  const [isRoundTabActive, setIsRoundTabActive] = useState(false);

  const onChange = (key: string) => {
    setActiveTabKey(key);
    setCurrentPage(1);
  };

  return (
    <Fragment>
      <TabButtonSection>
        <Buttons.Button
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
        </Buttons.Button>
        {isRaceTabActive ? (
          <Buttons.Button
            filled={!isRoundTabActive}
            onClick={() => {
              setIsRoundTabActive(false);
            }}
          >
            {" "}
            {isRoundTabActive
              ? locale === "ar"
                ? selectedRace?.RaceNameA
                : selectedRace?.RaceNameE
              : t("common:events_management_tab_title_race")}
          </Buttons.Button>
        ) : null}
        {isRoundTabActive ? (
          <Buttons.Button>
            {t("common:events_management_tab_title_round")}
          </Buttons.Button>
        ) : null}
      </TabButtonSection>
      <Card bodyStyle={{ padding: 0 }}>
        {isRoundTabActive ? (
          <RoundsContent
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            selectedRace={selectedRace}
          />
        ) : isRaceTabActive ? (
          <RacesContent
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            setIsRoundTabActive={setIsRoundTabActive}
            setSelectedRace={setSelectedRace}
            selectedEvent={selectedEvent}
          />
        ) : (
          <EventsContent
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            setIsRaceTabActive={setIsRaceTabActive}
            setSelectedEvent={setSelectedEvent}
          />
        )}
      </Card>
      <AddEventFormModal setCurrentPage={setCurrentPage} />
      <AddRaceFormModal
        setCurrentPage={setCurrentPage}
        selectedEvent={selectedEvent}
      />
      <AddRoundFormModal
        setCurrentPage={setCurrentPage}
        selectedRace={selectedRace}
      />
    </Fragment>
  );
}

export default EventsManagement;
