import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";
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
export interface RegistrationRenewalState {
  registrationRenewals: any[];
  fetchingStatus: string;
  registrationRenewalDashboardCounts: any;
  registrationRenewalDashboardCountsFetchingStatus: string;
  TotalRecords: number;
  message: string | null;
  error: string | null;
}

const initialState: RegistrationRenewalState = {
  registrationRenewals: [],
  fetchingStatus: "idle",
  registrationRenewalDashboardCounts: null,
  registrationRenewalDashboardCountsFetchingStatus: "idle",
  TotalRecords: 1,
  message: null,
  error: null,
};

export const getRegistrationRenewalList = createAsyncThunk(
  "registrationRenewal/getRegistrationRenewalList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getRegistrationRenewalList",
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

export const getRenewalDashBoard = createAsyncThunk(
  "registrationRenewal/getRenewalDashBoard",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Services/getRenewalDashBoard", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const verifyRegistrationRenewalRequest = createAsyncThunk(
  "registrationRenewal/verifyRegistrationRenewalRequest",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/verifyRegistrationRenewalRequest",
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

export const rejectRegistrationRenewalRequest = createAsyncThunk(
  "registrationRenewal/rejectRegistrationRenewalRequest",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/rejectRegistrationRenewalRequest",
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

const registrationRenewalSlice = createSlice({
  name: "registrationRenewal",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getRegistrationRenewalList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRegistrationRenewalList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.registrationRenewals =
              action.payload.data.RenewalRequests || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getRegistrationRenewalList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getRenewalDashBoard.pending, (state) => {
        state.registrationRenewalDashboardCountsFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRenewalDashBoard.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.registrationRenewalDashboardCountsFetchingStatus = "succeeded";
          if (action.payload) {
            state.registrationRenewalDashboardCounts =
              action.payload.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getRenewalDashBoard.rejected, (state) => {
        state.registrationRenewalDashboardCountsFetchingStatus = "failed";
      })
      .addCase(verifyRegistrationRenewalRequest.pending, (state) => {
        state.message = null;
      })
      .addCase(
        verifyRegistrationRenewalRequest.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        verifyRegistrationRenewalRequest.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(rejectRegistrationRenewalRequest.pending, (state) => {
        state.message = null;
      })
      .addCase(
        rejectRegistrationRenewalRequest.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        rejectRegistrationRenewalRequest.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default registrationRenewalSlice.reducer;
