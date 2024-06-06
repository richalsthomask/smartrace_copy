import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface TahjeenHoldResultState {
  tahjeenHoldResultList: any[];
  fetchingStatus: string;
  message: string | null;
  error: string | null;
  TotalRecords: number;
}

const initialState: TahjeenHoldResultState = {
  tahjeenHoldResultList: [],
  fetchingStatus: "idle",
  message: null,
  error: null,
  TotalRecords: 1,
};

export const getTahjeenHoldPrizeForValidation = createAsyncThunk(
  "tahjeenHoldResult/getTahjeenHoldPrizeForValidation",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Result/getTahjeenHoldPrizeForValidation",
        {
          params,
        }
      );
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

const tahjeenHoldResultSlice = createSlice({
  name: "tahjeenHoldResult",
  initialState,
  reducers: {
    resetTahjeenHoldResultList: (state) => {
      state.tahjeenHoldResultList = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTahjeenHoldPrizeForValidation.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTahjeenHoldPrizeForValidation.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.tahjeenHoldResultList =
              action.payload.data.ResultPrizes || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTahjeenHoldPrizeForValidation.rejected, (state) => {
        state.fetchingStatus = "failed";
      });
  },
});

export default tahjeenHoldResultSlice.reducer;
export const { resetTahjeenHoldResultList } = tahjeenHoldResultSlice.actions;
