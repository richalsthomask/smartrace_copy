import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface PrizeSearchState {
  prizeSearchList: any[];
  prizeSearchListStatus: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
}

const initialState: PrizeSearchState = {
  prizeSearchList: [],
  prizeSearchListStatus: "idle",
  TotalRecords: 1,
  message: null,
  filters: {},
  error: null,
};

export const getPrizeSearchList = createAsyncThunk(
  "prizeSearch/getPrizeSearchList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Result/getPrizeSearchList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

const prizeSearchSlice = createSlice({
  name: "prizeSearch",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
    resetPrizeSearchList: (state) => {
      state.prizeSearchList = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPrizeSearchList.pending, (state) => {
        state.prizeSearchListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getPrizeSearchList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.prizeSearchListStatus = "succeeded";
          if (action.payload) {
            state.prizeSearchList = action?.payload?.data?.ResultPrizes || [];
            state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getPrizeSearchList.rejected, (state) => {
        state.prizeSearchListStatus = "failed";
      });
  },
});

export default prizeSearchSlice.reducer;

export const { setFilters, resetPrizeSearchList } = prizeSearchSlice.actions;
