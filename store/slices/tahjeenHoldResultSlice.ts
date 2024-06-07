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

export const claimTahjeenHoldResult = createAsyncThunk(
  "tahjeenHoldResult/claimTahjeenHoldResult",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/claimTahjeenHoldResult",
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

export const validateTahjeenHoldResult = createAsyncThunk(
  "tahjeenHoldResult/validateTahjeenHoldResult",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/validateTahjeenHoldResult",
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

export const cancelTahjeenHoldResult = createAsyncThunk(
  "tahjeenHoldResult/cancelTahjeenHoldResult",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/cancelTahjeenHoldResult",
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
      })
      .addCase(claimTahjeenHoldResult.pending, (state) => {
        state.message = null;
      })
      .addCase(
        claimTahjeenHoldResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        claimTahjeenHoldResult.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(validateTahjeenHoldResult.pending, (state) => {
        state.message = null;
      })
      .addCase(
        validateTahjeenHoldResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        validateTahjeenHoldResult.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(cancelTahjeenHoldResult.pending, (state) => {
        state.message = null;
      })
      .addCase(
        cancelTahjeenHoldResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        cancelTahjeenHoldResult.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default tahjeenHoldResultSlice.reducer;
export const { resetTahjeenHoldResultList } = tahjeenHoldResultSlice.actions;
