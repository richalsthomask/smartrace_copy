import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface PreTestResultState {
  preTestResults: any[];
  preTestResultsStatus: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
}

const initialState: PreTestResultState = {
  preTestResults: [],
  preTestResultsStatus: "idle",
  TotalRecords: 1,
  message: null,
  filters: {},
  error: null,
};

export const getPreTestResultList = createAsyncThunk(
  "preTestResult/getPreTestResultList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Result/getPreTestResultList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

const preTestResultSlice = createSlice({
  name: "preTestResult",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
    resetPreTestResults: (state) => {
      state.preTestResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPreTestResultList.pending, (state) => {
        state.preTestResultsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getPreTestResultList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.preTestResultsStatus = "succeeded";
          if (action.payload) {
            state.preTestResults = action?.payload?.data?.PreTestResults || [];
            state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getPreTestResultList.rejected, (state) => {
        state.preTestResultsStatus = "failed";
      });
  },
});

export default preTestResultSlice.reducer;

export const { setFilters, resetPreTestResults } = preTestResultSlice.actions;
