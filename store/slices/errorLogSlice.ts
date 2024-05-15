import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";
import _ from "lodash";

// Define a type for the slice state
export interface ErrorLogState {
  message: string | null;
  errorLogSubmitting: boolean;
  error: string | null;
}

const initialState: ErrorLogState = {
  message: null,
  errorLogSubmitting: false,
  error: null,
};

export const logError = createAsyncThunk(
  "errorLog/logError",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("EventLog/logError", data);
      if (response?.data?.success) {
        return response?.data;
      }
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

const errorLogSlice = createSlice({
  name: "errorLog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(logError.pending, (state) => {
        state.message = null;
        state.errorLogSubmitting = true;
      })
      .addCase(logError.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
          state.errorLogSubmitting = false;
        }
      })
      .addCase(logError.rejected, (state, action: PayloadAction<any>) => {
        state.errorLogSubmitting = false;
        state.error = action?.payload;
        state.message = action?.payload?.message;
      });
  },
});

export default errorLogSlice.reducer;
