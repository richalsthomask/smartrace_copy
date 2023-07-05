import { combineReducers, Reducer } from "@reduxjs/toolkit";
import camelReducer from "./camelSlice";
import commonReducer from "./commonSlice";
import selfTrainingReducer from "./selfTrainingSlice";
import toastNotificationReducer from "./toastNotificationSlice";

const rootReducer = combineReducers({
  camel: camelReducer,
  common: commonReducer,
  selfTraining: selfTrainingReducer,
  toastNotification: toastNotificationReducer,
});

export default rootReducer;
