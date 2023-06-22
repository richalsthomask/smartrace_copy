import { combineReducers, Reducer } from "@reduxjs/toolkit";
import commonReducer from "./commonSlice";
import camelReducer from "./camelSlice";

const rootReducer = combineReducers({
  common: commonReducer,
  camel: camelReducer,
});

export default rootReducer;
