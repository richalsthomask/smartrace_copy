import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface RaceRegistrationState {
  raceResults: any[];
  raceResultsStatus: string;
  registrationByNeckNumber: null;
  registrationByNeckNumberStatus: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
}

const initialState: RaceRegistrationState = {
  raceResults: [],
  raceResultsStatus: "idle",
  registrationByNeckNumber: null,
  registrationByNeckNumberStatus: "idle",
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

export const deleteResult = createAsyncThunk(
  "raceResult/deleteResult",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Result/deleteResult", data);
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

export const createUpdateResult = createAsyncThunk(
  "raceResult/createUpdateResult",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/createUpdateResult",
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

export const getRegistrationByNeckNumber = createAsyncThunk(
  "raceResult/getRegistrationByNeckNumber",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Result/getRegistrationByNeckNumber",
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

export const swapRegistration = createAsyncThunk(
  "raceResult/swapRegistration",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/swapRegistration",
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

const raceResultSlice = createSlice({
  name: "raceResult",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
    resetRegistrationByNeckNumber: (state) => {
      state.registrationByNeckNumber = null;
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
      })
      .addCase(deleteResult.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            _.remove(state.raceResults, (item) => item.Id == Id);
            state.message = action.payload.message;
          }
        }
      )
      .addCase(deleteResult.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(createUpdateResult.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createUpdateResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createUpdateResult.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(getRegistrationByNeckNumber.pending, (state) => {
        state.registrationByNeckNumberStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRegistrationByNeckNumber.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.registrationByNeckNumberStatus = "succeeded";
          if (action.payload) {
            state.registrationByNeckNumber = action?.payload?.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getRegistrationByNeckNumber.rejected, (state) => {
        state.registrationByNeckNumberStatus = "failed";
      })
      .addCase(swapRegistration.pending, (state) => {
        state.message = null;
      })
      .addCase(
        swapRegistration.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        swapRegistration.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default raceResultSlice.reducer;

export const { setFilters, resetRegistrationByNeckNumber } =
  raceResultSlice.actions;
