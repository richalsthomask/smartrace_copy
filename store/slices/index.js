import camelReducer from "./camelSlice";
import commonReducer from "./commonSlice";
import eventsReducer from "./eventsSlice";
import localCamelReducer from "./localCamelSlice";
import { combineReducers } from "@reduxjs/toolkit";
import participantReducer from "./participantSlice";
import bannedCamelReducer from "./bannedCamelSlice";
import selfTrainingReducer from "./selfTrainingSlice";
import qualificationReducer from "./qualificationSlice";
import toastNotificationReducer from "./toastNotificationSlice";
import bannedParticipantReducer from "./bannedParticipantSlice";
import trophyQualificationReducer from "./trophyQualificationSlice";

const rootReducer = combineReducers({
  camel: camelReducer,
  common: commonReducer,
  events: eventsReducer,
  localCamel: localCamelReducer,
  participant: participantReducer,
  bannedCamel: bannedCamelReducer,
  selfTraining: selfTrainingReducer,
  qualification: qualificationReducer,
  toastNotification: toastNotificationReducer,
  bannedParticipant: bannedParticipantReducer,
  trophyQualification: trophyQualificationReducer,
});

export default rootReducer;
