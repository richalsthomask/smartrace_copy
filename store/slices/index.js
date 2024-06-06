import fineReducer from "./fineSlice";
import newsReducer from "./newsSlice";
import camelReducer from "./camelSlice";
import videoReducer from "./videoSlice";
import commonReducer from "./commonSlice";
import eventsReducer from "./eventsSlice";
import reRankReducer from "./reRankingSlice";
import documentReducer from "./documentSlice";
import dashboardReducer from "./dashboardSlice";
import labResultReducer from "./labResultSlice";
import localCamelReducer from "./localCamelSlice";
import raceResultReducer from "./raceResultSlice";
import { combineReducers } from "@reduxjs/toolkit";
import participantReducer from "./participantSlice";
import bannedCamelReducer from "./bannedCamelSlice";
import prizeSearchReducer from "./prizeSearchSlice";
import selfTrainingReducer from "./selfTrainingSlice";
import qualificationReducer from "./qualificationSlice";
import ageBreedCheckReducer from "./ageBreedCheckSlice";
import resultsSummaryReducer from "./resultsSummarySlice";
import proofingRequestReducer from "./proofingRequestSlice";
import transferRequestReducer from "./transferRequestSlice";
import raceRegistrationReducer from "./raceRegistrationSlice";
import toastNotificationReducer from "./toastNotificationSlice";
import bannedParticipantReducer from "./bannedParticipantSlice";
import tarsisAppointmentReducer from "./tarsisAppointmentSlice";
import trophyQualificationReducer from "./trophyQualificationSlice";
import registrationRenewalReducer from "./registrationRenewalSlice";
import camelTransferReducer from "./camelTransferSlice";
import preTestResultReducer from "./preTestResultSlice";
import errorLogReducer from "./errorLogSlice";
import tahjeenHoldResultReducer from "./tahjeenHoldResultSlice";

const rootReducer = combineReducers({
  news: newsReducer,
  fine: fineReducer,
  video: videoReducer,
  camel: camelReducer,
  common: commonReducer,
  events: eventsReducer,
  reRank: reRankReducer,
  document: documentReducer,
  dashboard: dashboardReducer,
  labResult: labResultReducer,
  localCamel: localCamelReducer,
  raceResult: raceResultReducer,
  participant: participantReducer,
  prizeSearch: prizeSearchReducer,
  bannedCamel: bannedCamelReducer,
  selfTraining: selfTrainingReducer,
  qualification: qualificationReducer,
  ageBreedCheck: ageBreedCheckReducer,
  resultsSummary: resultsSummaryReducer,
  proofinRequest: proofingRequestReducer,
  transferRequest: transferRequestReducer,
  raceRegistrations: raceRegistrationReducer,
  tarsisAppointment: tarsisAppointmentReducer,
  toastNotification: toastNotificationReducer,
  bannedParticipant: bannedParticipantReducer,
  trophyQualification: trophyQualificationReducer,
  registrationRenewal: registrationRenewalReducer,
  camelTransfer: camelTransferReducer,
  preTestResult: preTestResultReducer,
  errorLog: errorLogReducer,
  tahjeenHoldResult: tahjeenHoldResultReducer,
});

export default rootReducer;
