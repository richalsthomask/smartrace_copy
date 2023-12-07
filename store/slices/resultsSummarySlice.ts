import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface LabRegistrationState {
  resultSummaryList: any[];
  resultSummaryListStatus: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
}

const initialState: LabRegistrationState = {
  resultSummaryList: [],
  resultSummaryListStatus: "idle",
  TotalRecords: 1,
  message: null,
  filters: {},
  error: null,
};

export const getResultSummaryList = createAsyncThunk(
  "resultsSummary/getResultSummaryList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Result/getResultSummaryList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

const resultsSummarySlice = createSlice({
  name: "resultsSummary",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
    resetResultsSummarys: (state) => {
      state.resultSummaryList = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getResultSummaryList.pending, (state) => {
        state.resultSummaryListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getResultSummaryList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.resultSummaryListStatus = "succeeded";
          if (action.payload) {
            state.resultSummaryList =
              action?.payload?.data?.ResultSummary || [];
            state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getResultSummaryList.rejected, (state) => {
        state.resultSummaryListStatus = "failed";
      });
  },
});

export default resultsSummarySlice.reducer;

export const { setFilters, resetResultsSummarys } = resultsSummarySlice.actions;
