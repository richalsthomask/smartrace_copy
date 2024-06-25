import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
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
export interface RaceRegistrationState {
  raceRegistrations: any[];
  fetchingStatus: string;
  camelListForRegistration: any[];
  camelListForRegistrationStatus: string;
  cancelledRaceRegistrations: any[];
  cancelledRaceRegistrationsStatus: string;
  raceListForRegistration: any[];
  raceListForRegistrationStatus: string;
  roundListForRegistration: any[];
  roundListForRegistrationStatus: string;
  raceRegistration: null;
  raceRegistrationFetchingStatus: string;
  TotalRecords: number;
  message: string | null;
  QualificationMessage: string | null;
  filters: any;
  error: string | null;
}

const initialState: RaceRegistrationState = {
  raceRegistrations: [],
  fetchingStatus: "idle",
  camelListForRegistration: [],
  camelListForRegistrationStatus: "idle",
  cancelledRaceRegistrations: [],
  cancelledRaceRegistrationsStatus: "idle",
  raceListForRegistration: [],
  raceListForRegistrationStatus: "idle",
  roundListForRegistration: [],
  roundListForRegistrationStatus: "idle",
  raceRegistration: null,
  raceRegistrationFetchingStatus: "idle",
  TotalRecords: 1,
  message: null,
  QualificationMessage: null,
  filters: {},
  error: null,
};

export const getRaceRegistrationList = createAsyncThunk(
  "raceRegistration/getRaceRegistrationList",
  async (params: any, { dispatch }) => {
    try {
      const response = await axiosInstance.get(
        "Events/getRaceRegistrationList",
        {
          params,
        }
      );
      if (response?.data?.success) {
        return response?.data;
      }
      if (_.isNull(response?.data?.data)) {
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
      }
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getCamelListForRegistration = createAsyncThunk(
  "raceRegistration/getCamelListForRegistration",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Events/getCamelListForRegistration",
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

export const getCancelledRaceRegistrations = createAsyncThunk(
  "raceRegistration/getCancelledRaceRegistrations",
  async (params: any, { dispatch }) => {
    try {
      const response = await axiosInstance.get(
        "Events/getCancelledRaceRegistrations",
        {
          params,
        }
      );
      if (_.isNull(response?.data?.data)) {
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
      }
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getRaceListForRegistration = createAsyncThunk(
  "raceRegistration/getRaceListForRegistration",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Events/getRaceListForRegistration",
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

export const getRoundForRegistration = createAsyncThunk(
  "raceRegistration/getRoundForRegistration",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Events/getRoundForRegistration",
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

export const quickRegisterRace = createAsyncThunk(
  "events/quickRegisterRace",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/quickRegisterRace",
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

export const registerRace = createAsyncThunk(
  "events/registerRace",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/registerRace", data);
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

export const registerCamel = createAsyncThunk(
  "events/registerCamel",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/registerCamel", data);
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

export const unRegisterRace = createAsyncThunk(
  "events/unRegisterRace",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/unRegisterRace", data);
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

export const revertRegistrationCancellation = createAsyncThunk(
  "events/revertRegistrationCancellation",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/revertRegistrationCancellation",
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

export const createNewTrophyQualification = createAsyncThunk(
  "events/createNewTrophyQualification",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/createNewTrophyQualification",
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

export const unRegisterCamel = createAsyncThunk(
  "events/unRegisterCamel",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/unRegisterCamel", data);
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

export const cancelRegistration = createAsyncThunk(
  "events/cancelRegistration",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/cancelRegistration",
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

export const sendQualifiedMessage = createAsyncThunk(
  "events/sendQualifiedMessage",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/sendQualifiedMessage",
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

export const sendDisQualifiedMessage = createAsyncThunk(
  "events/sendDisQualifiedMessage",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/sendDisQualifiedMessage",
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

const raceRegistrationSlice = createSlice({
  name: "raceRegistration",
  initialState,
  reducers: {
    resetRegistration: (state) => {
      state.raceRegistration = null;
    },
    resetraceRegistrations: (state) => {
      state.raceRegistrations = [];
    },
    resetCancelledRaceRegistrations: (state) => {
      state.cancelledRaceRegistrations = [];
    },
    resetCamelListForRegistration: (state) => {
      state.camelListForRegistration = [];
    },
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getRaceRegistrationList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRaceRegistrationList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.raceRegistrations =
              action?.payload?.data?.RaceRegistrations || [];
            state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
            state.QualificationMessage =
              action?.payload?.data?.QualificationMessage;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getRaceRegistrationList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getCamelListForRegistration.pending, (state) => {
        state.camelListForRegistrationStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelListForRegistration.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.camelListForRegistrationStatus = "succeeded";
          if (action.payload) {
            state.camelListForRegistration =
              action?.payload?.data?.Camels || [];
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getCamelListForRegistration.rejected, (state) => {
        state.camelListForRegistrationStatus = "failed";
      })
      .addCase(getCancelledRaceRegistrations.pending, (state) => {
        state.cancelledRaceRegistrationsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCancelledRaceRegistrations.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.cancelledRaceRegistrationsStatus = "succeeded";
          if (action.payload) {
            state.cancelledRaceRegistrations =
              action?.payload?.data?.RaceRegistrations || [];
            state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getCancelledRaceRegistrations.rejected, (state) => {
        state.cancelledRaceRegistrationsStatus = "failed";
      })
      .addCase(getRaceListForRegistration.pending, (state) => {
        state.raceListForRegistrationStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRaceListForRegistration.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.raceListForRegistrationStatus = "succeeded";
          if (action.payload) {
            state.raceListForRegistration = action?.payload?.data?.Races || [];
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getRaceListForRegistration.rejected, (state) => {
        state.raceListForRegistrationStatus = "failed";
      })
      .addCase(getRoundForRegistration.pending, (state) => {
        state.roundListForRegistrationStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRoundForRegistration.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.roundListForRegistrationStatus = "succeeded";
          if (action.payload) {
            state.roundListForRegistration =
              action?.payload?.data?.Rounds || [];
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getRoundForRegistration.rejected, (state) => {
        state.roundListForRegistrationStatus = "failed";
      })
      .addCase(quickRegisterRace.pending, (state) => {
        state.message = null;
      })
      .addCase(
        quickRegisterRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        quickRegisterRace.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(registerRace.pending, (state) => {
        state.message = null;
      })
      .addCase(
        registerRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(registerRace.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(registerCamel.pending, (state) => {
        state.message = null;
      })
      .addCase(
        registerCamel.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(registerCamel.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(unRegisterRace.pending, (state) => {
        state.message = null;
      })
      .addCase(
        unRegisterRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(unRegisterRace.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(revertRegistrationCancellation.pending, (state) => {
        state.message = null;
      })
      .addCase(
        revertRegistrationCancellation.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        revertRegistrationCancellation.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(createNewTrophyQualification.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createNewTrophyQualification.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createNewTrophyQualification.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(unRegisterCamel.pending, (state) => {
        state.message = null;
      })
      .addCase(
        unRegisterCamel.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        unRegisterCamel.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(cancelRegistration.pending, (state) => {
        state.message = null;
      })
      .addCase(
        cancelRegistration.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        cancelRegistration.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(sendQualifiedMessage.pending, (state) => {
        state.message = null;
      })
      .addCase(
        sendQualifiedMessage.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        sendQualifiedMessage.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(sendDisQualifiedMessage.pending, (state) => {
        state.message = null;
      })
      .addCase(
        sendDisQualifiedMessage.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        sendDisQualifiedMessage.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default raceRegistrationSlice.reducer;
export const {
  resetraceRegistrations,
  resetRegistration,
  resetCancelledRaceRegistrations,
  setFilters,
  resetCamelListForRegistration,
} = raceRegistrationSlice.actions;
