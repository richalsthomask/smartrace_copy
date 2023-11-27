import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface RaceRegistrationState {
  raceResults: any[];
  raceResultsStatus: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
}

const initialState: RaceRegistrationState = {
  raceResults: [],
  raceResultsStatus: "idle",
  TotalRecords: 1,
  message: null,
  filters: {},
  error: null,
};

export const getResultList = createAsyncThunk(
  "raceResult/getResultList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Result/getResultList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

const raceResultSlice = createSlice({
  name: "raceResult",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getResultList.pending, (state) => {
        state.raceResultsStatus = "loading";
        state.message = null;
      })
      .addCase(getResultList.fulfilled, (state, action: PayloadAction<any>) => {
        state.raceResultsStatus = "succeeded";
        if (action.payload) {
          state.raceResults = action?.payload?.data?.Results || [];
          state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
          state.message = action.payload.message;
        }
      })
      .addCase(getResultList.rejected, (state) => {
        state.raceResultsStatus = "failed";
      });
  },
});

export default raceResultSlice.reducer;

export const { setFilters } = raceResultSlice.actions;
