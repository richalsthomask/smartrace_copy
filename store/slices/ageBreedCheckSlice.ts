import axiosInstance from "../../apis";
import { logError } from "./errorLogSlice";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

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
export interface AgeBreedCheckCamelState {
  ageBreedCheckCamels: any[];
  fetchingStatus: string;
  ageBreedCheckDetails: any;
  ageBreedCheckDetailsFetchingStatus: string;
  ageBreedCheckAppointments: any[];
  ageBreedCheckAppointmentsFetchingStatus: string;
  ageBreedCheckInProgressResults: any[];
  ageBreedCheckInProgressResultsFetchingStatus: string;
  ageBreedCheckDashboardCount: any[];
  ageBreedCheckDashboardCountFetchingStatus: string;
  ageCheckMessage: null;
  ageCheckMessageFetchingStatus: string;
  breedCheckMessage: null;
  breedCheckMessageFetchingStatus: string;
  message: string | null;
  TotalRecords: number;
  filters: any;
  error: string | null;
  ageBreedCheckClosed: any;
  ageBreedCheckAppointmentEnabled: string;
}

const initialState: AgeBreedCheckCamelState = {
  ageBreedCheckCamels: [],
  fetchingStatus: "idle",
  ageBreedCheckDetails: {},
  ageBreedCheckDetailsFetchingStatus: "idle",
  ageBreedCheckAppointments: [],
  ageBreedCheckAppointmentsFetchingStatus: "idle",
  ageBreedCheckInProgressResults: [],
  ageBreedCheckInProgressResultsFetchingStatus: "idle",
  ageBreedCheckDashboardCount: [],
  ageBreedCheckDashboardCountFetchingStatus: "idle",
  ageCheckMessage: null,
  ageCheckMessageFetchingStatus: "idle",
  breedCheckMessage: null,
  breedCheckMessageFetchingStatus: "idle",
  TotalRecords: 1,
  message: null,
  filters: {},
  error: null,
  ageBreedCheckClosed: "",
  ageBreedCheckAppointmentEnabled: "",
};

export const getAgeBreedCheckCamels = createAsyncThunk(
  "ageBreedCheck/getAgeBreedCheckCamels",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Camel/getAgeBreedCheckCamels", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getAgeBreedCheckDetailById = createAsyncThunk(
  "ageBreedCheck/getAgeBreedCheckDetailById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Camel/getAgeBreedCheckDetailById",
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

export const updateAgeBreedCheck = createAsyncThunk(
  "ageBreedCheck/updateAgeBreedCheck",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/updateAgeBreedCheck",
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

export const createAgeBreedCheck = createAsyncThunk(
  "ageBreedCheck/createAgeBreedCheck",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createAgeBreedCheck",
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

export const cancelAgeBreedCheck = createAsyncThunk(
  "ageBreedCheck/cancelAgeBreedCheck",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/cancelAgeBreedCheck",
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

export const blockAgeBreedCheck = createAsyncThunk(
  "ageBreedCheck/blockAgeBreedCheck",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/blockAgeBreedCheck",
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

export const holdUnHoldResultByAgeBreedCheck = createAsyncThunk(
  "ageBreedCheck/holdUnHoldResultByAgeBreedCheck",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/holdUnHoldResultByAgeBreedCheck",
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

export const getAgeBreedCheckAppointments = createAsyncThunk(
  "ageBreedCheck/getAgeBreedCheckAppointments",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Camel/getAgeBreedCheckAppointments",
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

export const createAgeBreedCheckAppointments = createAsyncThunk(
  "ageBreedCheck/createAgeBreedCheckAppointments",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createAgeBreedCheckAppointments",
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

export const updateAgeBreedCheckAppointment = createAsyncThunk(
  "ageBreedCheck/updateAgeBreedCheckAppointment",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/updateAgeBreedCheckAppointment",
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

export const getAgeBreedCheckInProgressResults = createAsyncThunk(
  "ageBreedCheck/getAgeBreedCheckInProgressResults",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Camel/getAgeBreedCheckInProgressResults",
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

export const cancelAgeBreedCheckAppointment = createAsyncThunk(
  "ageBreedCheck/cancelAgeBreedCheckAppointment",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/cancelAgeBreedCheckAppointment",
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

export const generateAgeCheckMessage = createAsyncThunk(
  "ageBreedCheck/generateAgeCheckMessage",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Camel/generateAgeCheckMessage",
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

export const generateBreedCheckMessage = createAsyncThunk(
  "ageBreedCheck/generateBreedCheckMessage",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Camel/generateBreedCheckMessage",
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

export const sendAgeBreedCheckMessage = createAsyncThunk(
  "ageBreedCheck/sendAgeBreedCheckMessage",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/sendAgeBreedCheckMessage",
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

export const getAgeBreedCheckDashBoard = createAsyncThunk(
  "tarsisAppointment/getAgeBreedCheckDashBoard",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Camel/getAgeBreedCheckDashBoard",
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

const ageBreedCheckSlice = createSlice({
  name: "ageBreedCheck",
  initialState,
  reducers: {
    resetAgeBreedCheckDetails: (state) => {
      state.ageBreedCheckDetails = {};
    },
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAgeBreedCheckCamels.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getAgeBreedCheckCamels.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.ageBreedCheckCamels =
              action.payload.data.AgeBreedCheckObject || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getAgeBreedCheckCamels.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getAgeBreedCheckDetailById.pending, (state) => {
        state.ageBreedCheckDetailsFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getAgeBreedCheckDetailById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.ageBreedCheckDetailsFetchingStatus = "succeeded";
          if (action.payload) {
            state.ageBreedCheckDetails =
              action.payload.data.AgeBreedCheckDetails || null;
            state.ageBreedCheckInProgressResults =
              action.payload.data.InProgressResult || [];
            state.message = action.payload.message;
            state.ageBreedCheckClosed =
              action.payload.data.
              AgeBreedCheckClosed
               || null;
            state.ageBreedCheckAppointmentEnabled =
              action.payload.data.AppointmentEnabled || null;
          }
        }
      )
      .addCase(getAgeBreedCheckDetailById.rejected, (state) => {
        state.ageBreedCheckDetailsFetchingStatus = "failed";
      })
      .addCase(createAgeBreedCheck.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createAgeBreedCheck.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createAgeBreedCheck.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateAgeBreedCheck.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateAgeBreedCheck.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateAgeBreedCheck.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(cancelAgeBreedCheck.pending, (state) => {
        state.message = null;
      })
      .addCase(
        cancelAgeBreedCheck.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        cancelAgeBreedCheck.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(blockAgeBreedCheck.pending, (state) => {
        state.message = null;
      })
      .addCase(
        blockAgeBreedCheck.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        blockAgeBreedCheck.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(holdUnHoldResultByAgeBreedCheck.pending, (state) => {
        state.message = null;
      })
      .addCase(
        holdUnHoldResultByAgeBreedCheck.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        holdUnHoldResultByAgeBreedCheck.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(getAgeBreedCheckAppointments.pending, (state) => {
        state.ageBreedCheckAppointmentsFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getAgeBreedCheckAppointments.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.ageBreedCheckAppointmentsFetchingStatus = "succeeded";
          if (action.payload) {
            state.ageBreedCheckAppointments =
              action.payload.data.Appointments || [];
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getAgeBreedCheckAppointments.rejected, (state) => {
        state.ageBreedCheckAppointmentsFetchingStatus = "failed";
      })
      .addCase(createAgeBreedCheckAppointments.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createAgeBreedCheckAppointments.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createAgeBreedCheckAppointments.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateAgeBreedCheckAppointment.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateAgeBreedCheckAppointment.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateAgeBreedCheckAppointment.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(getAgeBreedCheckInProgressResults.pending, (state) => {
        state.ageBreedCheckInProgressResultsFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getAgeBreedCheckInProgressResults.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.ageBreedCheckInProgressResultsFetchingStatus = "succeeded";
          if (action.payload) {
            state.ageBreedCheckInProgressResults =
              action.payload.data.RaceResults || [];
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getAgeBreedCheckInProgressResults.rejected, (state) => {
        state.ageBreedCheckInProgressResultsFetchingStatus = "failed";
      })
      .addCase(cancelAgeBreedCheckAppointment.pending, (state) => {
        state.message = null;
      })
      .addCase(
        cancelAgeBreedCheckAppointment.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        cancelAgeBreedCheckAppointment.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(generateAgeCheckMessage.pending, (state) => {
        state.ageCheckMessageFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        generateAgeCheckMessage.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.ageCheckMessageFetchingStatus = "succeeded";
          if (action.payload) {
            state.ageCheckMessage = action.payload.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(generateAgeCheckMessage.rejected, (state) => {
        state.ageCheckMessageFetchingStatus = "failed";
      })
      .addCase(generateBreedCheckMessage.pending, (state) => {
        state.breedCheckMessageFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        generateBreedCheckMessage.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.breedCheckMessageFetchingStatus = "succeeded";
          if (action.payload) {
            state.breedCheckMessage = action.payload.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(generateBreedCheckMessage.rejected, (state) => {
        state.breedCheckMessageFetchingStatus = "failed";
      })
      .addCase(sendAgeBreedCheckMessage.pending, (state) => {
        state.message = null;
      })
      .addCase(
        sendAgeBreedCheckMessage.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        sendAgeBreedCheckMessage.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(getAgeBreedCheckDashBoard.pending, (state) => {
        state.ageBreedCheckDashboardCountFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getAgeBreedCheckDashBoard.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.ageBreedCheckDashboardCountFetchingStatus = "succeeded";
          if (action.payload) {
            state.ageBreedCheckDashboardCount =
              action.payload.data.DashboardCounts || [];
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getAgeBreedCheckDashBoard.rejected, (state) => {
        state.ageBreedCheckDashboardCountFetchingStatus = "failed";
      });
  },
});

export default ageBreedCheckSlice.reducer;
export const { resetAgeBreedCheckDetails, setFilters } =
  ageBreedCheckSlice.actions;
