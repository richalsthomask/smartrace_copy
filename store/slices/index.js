import camelReducer from "./camelSlice";
import commonReducer from "./commonSlice";
import eventsReducer from "./eventsSlice";
import localCamelReducer from "./localCamelSlice";
import { combineReducers } from "@reduxjs/toolkit";
import bannedCamelReducer from "./bannedCamelSlice";
import selfTrainingReducer from "./selfTrainingSlice";
import qualificationReducer from "./qualificationSlice";
import toastNotificationReducer from "./toastNotificationSlice";

const rootReducer = combineReducers({
  camel: camelReducer,
  common: commonReducer,
  events: eventsReducer,
  localCamel: localCamelReducer,
  bannedCamel: bannedCamelReducer,
  selfTraining: selfTrainingReducer,
  qualification: qualificationReducer,
  toastNotification: toastNotificationReducer,
});

export default rootReducer;
