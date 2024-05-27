import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface FineState {
  fineList: any[];
  fineListStatus: string;
  fineSummaryDetails: null | any;
  fineSummaryDetailsStatus: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  camelFilters: any;
  error: string | null;
  isPublicOnly: boolean;
}

const initialState: FineState = {
  fineList: [],
  fineListStatus: "idle",
  fineSummaryDetails: null,
  fineSummaryDetailsStatus: "idle",
  TotalRecords: 1,
  message: null,
  filters: {
    periodFrom: "",
    periodTo: "",
    teamId: 1,
    participantId: "",
    referenceNumber: "",
    microchipNumber: "",
  },
  camelFilters: {
    periodFrom: "",
    periodTo: "",
    teamId: 3,
    participantId: "",
    microchipNumber: "",
    referenceNumber: "",
  },
  error: null,
  isPublicOnly: false,
};

export const getFineList = createAsyncThunk(
  "fine/getFineList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Fine/getFineList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getFineDetailById = createAsyncThunk(
  "fine/getFineDetailById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Fine/getFineDetailById", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const createFine = createAsyncThunk(
  "fine/createFine",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Fine/createFine", data);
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

export const updateFine = createAsyncThunk(
  "fine/updateFine",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Fine/updateFine", data);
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

export const createFineAppointments = createAsyncThunk(
  "fine/createFineAppointments",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Fine/createFineAppointments",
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

export const createFinePayment = createAsyncThunk(
  "fine/createFinePayment",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Fine/createFinePayment", data);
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

export const deleteFineAppointments = createAsyncThunk(
  "fine/deleteFineAppointments",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Fine/deleteFineAppointments",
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

export const deleteFinePayments = createAsyncThunk(
  "fine/deleteFinePayments",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Fine/deleteFinePayments",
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

const fineSlice = createSlice({
  name: "fine",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
    setCamelFilters: (state, action) => {
      state.camelFilters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFineList.pending, (state) => {
        state.fineListStatus = "loading";
        state.message = null;
      })
      .addCase(getFineList.fulfilled, (state, action: PayloadAction<any>) => {
        state.fineListStatus = "succeeded";
        if (action.payload) {
          state.fineList = action?.payload?.data?.FineList || [];
          state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
          state.message = action.payload.message;
        }
      })
      .addCase(getFineList.rejected, (state) => {
        state.fineListStatus = "failed";
      })
      .addCase(getFineDetailById.pending, (state) => {
        state.fineSummaryDetailsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getFineDetailById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fineSummaryDetailsStatus = "succeeded";
          if (action.payload) {
            state.fineSummaryDetails = action?.payload?.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getFineDetailById.rejected, (state) => {
        state.fineSummaryDetailsStatus = "failed";
      })
      .addCase(createFine.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createFine.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(createFine.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(updateFine.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateFine.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(updateFine.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(createFineAppointments.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createFineAppointments.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createFineAppointments.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(createFinePayment.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createFinePayment.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createFinePayment.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(deleteFineAppointments.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteFineAppointments.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        deleteFineAppointments.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(deleteFinePayments.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteFinePayments.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        deleteFinePayments.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default fineSlice.reducer;

export const { setFilters, setCamelFilters } = fineSlice.actions;
