import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";

// Define a type for the slice state
export interface TarsisAppointmentState {
  tarsisAppointments: any[];
  fetchingStatus: string;
  tarsisScheduleList: any[];
  tarsisScheduleListFetchingStatus: string;
  tarsisSchedule: null;
  tarsisScheduleFetchingStatus: string;
  message: string | null;
  TotalRecords: number;
  filters: any;
  error: string | null;
}

const initialState: TarsisAppointmentState = {
  tarsisAppointments: [],
  tarsisScheduleList: [],
  TotalRecords: 1,
  fetchingStatus: "idle",
  tarsisScheduleListFetchingStatus: "idle",
  tarsisSchedule: null,
  tarsisScheduleFetchingStatus: "idle",
  message: null,
  filters: {},
  error: null,
};

export const getTarsisList = createAsyncThunk(
  "tarsisAppointment/getTarsisList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Services/getTarsisList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getTarsisSchedule = createAsyncThunk(
  "tarsisAppointment/getTarsisSchedule",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Services/getTarsisSchedule", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getTarsisScheduleById = createAsyncThunk(
  "tarsisAppointment/getTarsisScheduleById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getTarsisScheduleById",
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

export const createNewTarsisSchedule = createAsyncThunk(
  "tarsisAppointment/createNewTarsisSchedule",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/createNewTarsisSchedule",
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

export const updateTarsisSchedule = createAsyncThunk(
  "tarsisAppointment/updateTarsisSchedule",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/updateTarsisSchedule",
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

const tarsisAppointmentSlice = createSlice({
  name: "tarsisAppointment",
  initialState,
  reducers: {
    resetTarsisSchedule: (state) => {
      state.tarsisSchedule = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTarsisList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(getTarsisList.fulfilled, (state, action: PayloadAction<any>) => {
        state.fetchingStatus = "succeeded";
        if (action.payload) {
          state.tarsisAppointments =
            action.payload.data.TarsisAppointments || [];
          state.TotalRecords = action.payload.data.TotalRecord || 10;
          state.message = action.payload.message;
        }
      })
      .addCase(getTarsisList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getTarsisSchedule.pending, (state) => {
        state.tarsisScheduleListFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTarsisSchedule.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.tarsisScheduleListFetchingStatus = "succeeded";
          if (action.payload) {
            state.tarsisScheduleList =
              action.payload.data.TarsisSchedules || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTarsisSchedule.rejected, (state) => {
        state.tarsisScheduleListFetchingStatus = "failed";
      })
      .addCase(getTarsisScheduleById.pending, (state) => {
        state.tarsisScheduleFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTarsisScheduleById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.tarsisScheduleFetchingStatus = "succeeded";
          if (action.payload) {
            state.tarsisSchedule = action.payload.data.ScheduleDetail || null;
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTarsisScheduleById.rejected, (state) => {
        state.tarsisScheduleFetchingStatus = "failed";
      })
      .addCase(createNewTarsisSchedule.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createNewTarsisSchedule.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createNewTarsisSchedule.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateTarsisSchedule.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateTarsisSchedule.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateTarsisSchedule.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default tarsisAppointmentSlice.reducer;
export const { resetTarsisSchedule } = tarsisAppointmentSlice.actions;
