import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface PreTestResultState {
  preTestResults: any[];
  preTestResultsStatus: string;
  preTestDetails: null;
  preTestDetailsStatus: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
  buttonLoader: string;
}

const initialState: PreTestResultState = {
  preTestResults: [],
  preTestResultsStatus: "idle",
  preTestDetails: null,
  preTestDetailsStatus: "idle",
  TotalRecords: 1,
  message: null,
  filters: {},
  error: null,
  buttonLoader: "idle",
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

export const getPreTestDetailById = createAsyncThunk(
  "labResult/getPreTestDetailById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Result/getPreTestDetailById", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const updatePreTestDetails = createAsyncThunk(
  "labResult/updatePreTestDetails",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/updatePreTestDetails",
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

export const createPretestBulkFine = createAsyncThunk(
  "preTestResult/createPretestBulkFine",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/createPretestBulkFine",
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

export const bulkPretestResultPass = createAsyncThunk(
  "preTestResult/bulkPretestResultPass",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/bulkPretestResultPass",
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
      })
      .addCase(getPreTestDetailById.pending, (state) => {
        state.preTestDetailsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getPreTestDetailById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.preTestDetailsStatus = "succeeded";
          if (action.payload) {
            state.preTestDetails = action?.payload?.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getPreTestDetailById.rejected, (state) => {
        state.preTestDetailsStatus = "failed";
      })
      .addCase(createPretestBulkFine.pending, (state) => {
        state.message = null;
        state.buttonLoader = "loading";
      })
      .addCase(
        createPretestBulkFine.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            state.buttonLoader = "succeeded";
          }
        }
      )
      .addCase(
        createPretestBulkFine.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
          state.buttonLoader = "failed";
        }
      )
      .addCase(bulkPretestResultPass.pending, (state) => {
        state.message = null;
        state.buttonLoader = "loading";
      })
      .addCase(
        bulkPretestResultPass.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            state.buttonLoader = "succeeded";
          }
        }
      )
      .addCase(
        bulkPretestResultPass.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
          state.buttonLoader = "failed";
        }
      )
      .addCase(updatePreTestDetails.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updatePreTestDetails.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updatePreTestDetails.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default preTestResultSlice.reducer;

export const { setFilters, resetPreTestResults } = preTestResultSlice.actions;
