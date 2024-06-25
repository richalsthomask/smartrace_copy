import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";
import _ from "lodash";
import { logError } from "./errorLogSlice";

let adminDetails: any;
if (typeof window !== "undefined") {
  try {
    adminDetails = window.sessionStorage.getItem("smart_race_admin_details");
    if (typeof adminDetails === "string") {
      adminDetails = JSON.parse(adminDetails);
    }
  } catch (e) {
    adminDetails = null;
  }
}

// Define a type for the slice state
export interface TarsisAppointmentState {
  tarsisAppointments: any[];
  tarsisDashboardCounts: any;
  fetchingStatus: string;
  tarsisScheduleList: any[];
  tarsisScheduleListFetchingStatus: string;
  tarsisDashboardCountsFetchingStatus: string;
  tarsisSchedule: null;
  tarsisScheduleFetchingStatus: string;
  tarsisLocationList: any[];
  tarsisLocationListFetchingStatus: string;
  participantTarsisLocations: any[];
  participantTarsisLocationsFetchingStatus: string;
  tarsisParticipantTrainerList: any[];
  tarsisParticipantTrainerListFetchingStatus: string;
  tarsisLocationsByParticipant: null;
  tarsisLocationsByParticipantFetchingStatus: string;
  message: string | null;
  TotalRecords: number;
  filters: any;
  error: string | null;
}

const initialState: TarsisAppointmentState = {
  tarsisAppointments: [],
  tarsisScheduleList: [],
  tarsisDashboardCounts: null,
  TotalRecords: 1,
  fetchingStatus: "idle",
  tarsisLocationList: [],
  tarsisScheduleListFetchingStatus: "idle",
  participantTarsisLocations: [],
  participantTarsisLocationsFetchingStatus: "idle",
  tarsisParticipantTrainerList: [],
  tarsisParticipantTrainerListFetchingStatus: "idle",
  tarsisLocationsByParticipant: null,
  tarsisLocationsByParticipantFetchingStatus: "idle",
  tarsisDashboardCountsFetchingStatus: "idle",
  tarsisLocationListFetchingStatus: "idle",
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

export const getTarsisDashBoard = createAsyncThunk(
  "tarsisAppointment/getTarsisDashBoard",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Services/getTarsisDashBoard", {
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

export const getTarsisLocations = createAsyncThunk(
  "tarsisAppointment/getTarsisLocations",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Services/getTarsisLocations", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getParticipantTarsisLocations = createAsyncThunk(
  "tarsisAppointment/getParticipantTarsisLocations",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getParticipantTarsisLocations",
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

export const getTarsisLocationsByParticipant = createAsyncThunk(
  "tarsisAppointment/getTarsisLocationsByParticipant",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getTarsisLocationsByParticipant",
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

export const getParticipantTrainerList = createAsyncThunk(
  "tarsisAppointment/getParticipantTrainerList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getParticipantTrainerList",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const updateParticipantTarsisLocaton = createAsyncThunk(
  "tarsisAppointment/updateParticipantTarsisLocaton",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/updateParticipantTarsisLocaton",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const updateSkippedAppointments = createAsyncThunk(
  "tarsisAppointment/updateSkippedAppointments",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/updateSkippedAppointments",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const updateAbudhabiChip = createAsyncThunk(
  "tarsisAppointment/updateAbudhabiChip",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/updateAbudhabiChip",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const updateAbudhabiInvoice = createAsyncThunk(
  "tarsisAppointment/updateAbudhabiInvoice",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/updateAbudhabiInvoice",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const activateInactivateSchedule = createAsyncThunk(
  "tarsisAppointment/activateInactivateSchedule",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/activateInactivateSchedule",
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

export const DeleteTraisisParticipantTrainer = createAsyncThunk(
  "tarsisAppointment/DeleteTraisisParticipantTrainer",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/DeleteTraisisParticipantTrainer",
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

export const CreateTraisisParticipantTrainer = createAsyncThunk(
  "tarsisAppointment/CreateTraisisParticipantTrainer",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/CreateTraisisParticipantTrainer",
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
      .addCase(getTarsisDashBoard.pending, (state) => {
        state.tarsisDashboardCountsFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTarsisDashBoard.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.tarsisDashboardCountsFetchingStatus = "succeeded";
          if (action.payload) {
            state.tarsisDashboardCounts = action.payload.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTarsisDashBoard.rejected, (state) => {
        state.tarsisDashboardCountsFetchingStatus = "failed";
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
      )
      .addCase(updateParticipantTarsisLocaton.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateParticipantTarsisLocaton.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateParticipantTarsisLocaton.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateSkippedAppointments.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateSkippedAppointments.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateSkippedAppointments.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateAbudhabiChip.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateAbudhabiChip.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateAbudhabiChip.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateAbudhabiInvoice.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateAbudhabiInvoice.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateAbudhabiInvoice.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(activateInactivateSchedule.pending, (state) => {
        state.message = null;
      })
      .addCase(
        activateInactivateSchedule.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action.meta.arg.Id;
            const existingTarsisScheduleIndex = _.findIndex(
              state.tarsisScheduleList,
              {
                Id,
              }
            );
            if (existingTarsisScheduleIndex > -1) {
              const tempTarsisSchedule = [...state.tarsisScheduleList];
              const updatedObj = {
                ...tempTarsisSchedule[existingTarsisScheduleIndex],
                IsActive: tempTarsisSchedule[existingTarsisScheduleIndex]
                  ?.IsActive
                  ? false
                  : true,
              };
              state.tarsisScheduleList[existingTarsisScheduleIndex] =
                updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        activateInactivateSchedule.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(getTarsisLocations.pending, (state) => {
        state.tarsisLocationListFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTarsisLocations.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.tarsisLocationListFetchingStatus = "succeeded";
          if (action.payload.data) {
            state.tarsisLocationList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getTarsisLocations.rejected, (state) => {
        state.tarsisLocationListFetchingStatus = "failed";
      })
      .addCase(getParticipantTarsisLocations.pending, (state) => {
        state.participantTarsisLocationsFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getParticipantTarsisLocations.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.participantTarsisLocationsFetchingStatus = "succeeded";
          if (action.payload) {
            state.participantTarsisLocations =
              action.payload.data.TarsisLocations || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getParticipantTarsisLocations.rejected, (state) => {
        state.participantTarsisLocationsFetchingStatus = "failed";
      })
      .addCase(getTarsisLocationsByParticipant.pending, (state) => {
        state.tarsisLocationsByParticipantFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTarsisLocationsByParticipant.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.tarsisLocationsByParticipantFetchingStatus = "succeeded";
          if (action.payload) {
            state.tarsisLocationsByParticipant = action.payload.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTarsisLocationsByParticipant.rejected, (state) => {
        state.tarsisLocationsByParticipantFetchingStatus = "failed";
      })
      .addCase(getParticipantTrainerList.pending, (state) => {
        state.tarsisParticipantTrainerListFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getParticipantTrainerList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.tarsisParticipantTrainerListFetchingStatus = "succeeded";
          if (action.payload) {
            state.tarsisParticipantTrainerList =
              action.payload.data?.TarisParticipantTrainer || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getParticipantTrainerList.rejected, (state) => {
        state.tarsisParticipantTrainerListFetchingStatus = "failed";
      })
      .addCase(
        DeleteTraisisParticipantTrainer.pending,
        (state, action: PayloadAction<any>) => {
          state.message = null;
        }
      )
      .addCase(
        DeleteTraisisParticipantTrainer.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            _.remove(
              state.tarsisParticipantTrainerList,
              (participantTrainer) => participantTrainer.Id == Id
            );
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        DeleteTraisisParticipantTrainer.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(
        CreateTraisisParticipantTrainer.pending,
        (state, action: PayloadAction<any>) => {
          state.message = null;
        }
      )
      .addCase(
        CreateTraisisParticipantTrainer.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        CreateTraisisParticipantTrainer.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default tarsisAppointmentSlice.reducer;
export const { resetTarsisSchedule } = tarsisAppointmentSlice.actions;
