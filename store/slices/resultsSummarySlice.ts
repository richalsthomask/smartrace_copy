import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface LabRegistrationState {
  resultSummaryList: any[];
  resultSummaryListStatus: string;
  pendingRounds: any;
  buttonLoader: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
}

const initialState: LabRegistrationState = {
  resultSummaryList: [],
  resultSummaryListStatus: "idle",
  pendingRounds: null,
  buttonLoader: "idle",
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

export const verifyResult = createAsyncThunk(
  "resultsSummary/verifyResult",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Result/verifyResult", data);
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

export const bulkVerifyResult = createAsyncThunk(
  "resultsSummary/bulkVerifyResult",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/bulkVerifyResult",
        data
      );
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
            state.pendingRounds = action?.payload?.data?.PendingRounds || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getResultSummaryList.rejected, (state) => {
        state.resultSummaryListStatus = "failed";
      })
      .addCase(verifyResult.pending, (state) => {
        state.message = null;
        state.buttonLoader = "loading";
      })
      .addCase(
        verifyResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.buttonLoader = "succeeded";
            state.message = action.payload.message;
            const Id = action?.meta?.arg?.SelectedRoundId;
            const existingResultSummaryListIndex = _.findIndex(
              state.resultSummaryList,
              {
                RoundId: Id,
              }
            );
            if (existingResultSummaryListIndex > -1) {
              const tempResultSummaryList = [...state.resultSummaryList];
              const updatedObj = {
                ...tempResultSummaryList[existingResultSummaryListIndex],
                RaceResultStatus: 2,
              };
              state.resultSummaryList[existingResultSummaryListIndex] =
                updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(verifyResult.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
        state.buttonLoader = "failed";
      })
      .addCase(bulkVerifyResult.pending, (state) => {
        state.message = null;
        state.buttonLoader = "loading";
      })
      .addCase(
        bulkVerifyResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            state.buttonLoader = "succeeded";
          }
        }
      )
      .addCase(
        bulkVerifyResult.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
          state.buttonLoader = "failed";
        }
      );
  },
});

export default resultsSummarySlice.reducer;

export const { setFilters, resetResultsSummarys } = resultsSummarySlice.actions;
