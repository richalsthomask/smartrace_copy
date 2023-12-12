import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface ReRankingState {
  resultListForReRank: any[];
  resultListForReRankStatus: string;
  TotalRecords: number;
  filters: any;
  message: string | null;
  error: string | null;
  reRankButtonLoader: string;
  cancelRankButtonLoader: string;
}

const initialState: ReRankingState = {
  resultListForReRank: [],
  resultListForReRankStatus: "idle",
  TotalRecords: 1,
  filters: {},
  message: null,
  error: null,
  reRankButtonLoader: "idle",
  cancelRankButtonLoader: "idle",
};

export const getResultListForRerank = createAsyncThunk(
  "reRank/getResultListForRerank",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Result/getResultListForRerank",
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

export const reRankRound = createAsyncThunk(
  "reRank/reRankRound",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Result/reRankRound", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      return rejectWithValue(response?.data);
    } catch (error: any) {
      dispatch(
        createNotification({
          message: error?.response?.data?.ExceptionMessage,
          type: "error",
        })
      );
      return rejectWithValue(error?.response?.data);
    }
  }
);

export const cancelRank = createAsyncThunk(
  "reRank/cancelRank",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Result/cancelRank", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      return rejectWithValue(response?.data);
    } catch (error: any) {
      dispatch(
        createNotification({
          message: error?.response?.data?.ExceptionMessage,
          type: "error",
        })
      );
      return rejectWithValue(error?.response?.data);
    }
  }
);

const reRankSlice = createSlice({
  name: "reRank",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getResultListForRerank.pending, (state) => {
        state.resultListForReRankStatus = "loading";
        state.message = null;
      })
      .addCase(
        getResultListForRerank.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.resultListForReRankStatus = "succeeded";
          if (action.payload) {
            state.resultListForReRank = action?.payload?.data?.Results || [];
            state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getResultListForRerank.rejected, (state) => {
        state.resultListForReRankStatus = "failed";
      })
      .addCase(reRankRound.pending, (state) => {
        state.message = null;
        state.reRankButtonLoader = "loading";
      })
      .addCase(
        reRankRound.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.reRankButtonLoader = "succeeded";
            state.message = action.payload.message;
          }
        }
      )
      .addCase(reRankRound.rejected, (state, action: PayloadAction<any>) => {
        state.reRankButtonLoader = "faile";
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(cancelRank.pending, (state) => {
        state.message = null;
        state.cancelRankButtonLoader = "loading";
      })
      .addCase(
        cancelRank.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            state.cancelRankButtonLoader = "succeeded";
          }
        }
      )
      .addCase(cancelRank.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
        state.cancelRankButtonLoader = "faile";
      });
  },
});

export default reRankSlice.reducer;

export const { setFilters } = reRankSlice.actions;
