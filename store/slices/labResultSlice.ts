import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface LabRegistrationState {
  labResults: any[];
  labResultsStatus: string;
  labSubstanceListByType: any[];
  labSubstanceListByTypeStatus: string;
  labTestDetails: null;
  labTestDetailsStatus: string;
  buttonLoader: string;
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
  isPublicOnly: boolean;
}

const initialState: LabRegistrationState = {
  labResults: [],
  labResultsStatus: "idle",
  labSubstanceListByType: [],
  labSubstanceListByTypeStatus: "idle",
  labTestDetails: null,
  labTestDetailsStatus: "idle",
  buttonLoader: "idle",
  TotalRecords: 1,
  message: null,
  filters: {},
  error: null,
  isPublicOnly: false,
};

export const getLabResultList = createAsyncThunk(
  "labResult/getLabResultList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Result/getLabResultList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getLabTestDetailById = createAsyncThunk(
  "labResult/getLabTestDetailById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Result/getLabTestDetailById", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getLabSubstanceListByType = createAsyncThunk(
  "labResult/getLabSubstanceListByType",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Result/getLabSubstanceListByType",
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

export const updateLabTestResult = createAsyncThunk(
  "labResult/updateLabTestResult",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/updateLabTestResult",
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

export const createBulkFineAll = createAsyncThunk(
  "labResult/createBulkFineAll",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/createBulkFineAll",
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

export const createBulkFinePublicOnly = createAsyncThunk(
  "labResult/createBulkFinePublicOnly",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/createBulkFinePublicOnly",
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

export const bulkResultPass = createAsyncThunk(
  "labResult/bulkResultPass",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Result/bulkResultPass", data);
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

export const updateLabTestDetails = createAsyncThunk(
  "labResult/updateLabTestDetails",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Result/updateLabTestDetails",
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

const labResultSlice = createSlice({
  name: "labResult",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      console.log("action", action);
      state.filters = action?.payload;
    },
    resetLabResults: (state) => {
      state.labResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getLabResultList.pending, (state) => {
        state.labResultsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getLabResultList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.labResultsStatus = "succeeded";
          if (action.payload) {
            state.labResults = action?.payload?.data?.LabResults || [];
            state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getLabResultList.rejected, (state) => {
        state.labResultsStatus = "failed";
      })
      .addCase(getLabTestDetailById.pending, (state) => {
        state.labTestDetailsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getLabTestDetailById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.labTestDetailsStatus = "succeeded";
          if (action.payload) {
            state.labTestDetails = action?.payload?.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getLabTestDetailById.rejected, (state) => {
        state.labTestDetailsStatus = "failed";
      })
      .addCase(getLabSubstanceListByType.pending, (state) => {
        state.labSubstanceListByTypeStatus = "loading";
        state.message = null;
      })
      .addCase(
        getLabSubstanceListByType.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.labSubstanceListByTypeStatus = "succeeded";
          if (action.payload) {
            state.labSubstanceListByType =
              action?.payload?.data?.LabSubstances || [];
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getLabSubstanceListByType.rejected, (state) => {
        state.labSubstanceListByTypeStatus = "failed";
      })
      .addCase(updateLabTestResult.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateLabTestResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateLabTestResult.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(createBulkFineAll.pending, (state) => {
        state.message = null;
        state.buttonLoader = "loading";
      })
      .addCase(
        createBulkFineAll.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            state.buttonLoader = "succeeded";
          }
        }
      )
      .addCase(
        createBulkFineAll.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
          state.buttonLoader = "failed";
        }
      )
      .addCase(createBulkFinePublicOnly.pending, (state) => {
        state.message = null;
        state.buttonLoader = "loading";
        state.isPublicOnly = true;
      })
      .addCase(
        createBulkFinePublicOnly.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            state.buttonLoader = "succeeded";
            state.isPublicOnly = false;
          }
        }
      )
      .addCase(
        createBulkFinePublicOnly.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
          state.buttonLoader = "failed";
          state.isPublicOnly = false;
        }
      )
      .addCase(bulkResultPass.pending, (state) => {
        state.message = null;
        state.buttonLoader = "loading";
      })
      .addCase(
        bulkResultPass.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            state.buttonLoader = "succeeded";
          }
        }
      )
      .addCase(bulkResultPass.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
        state.buttonLoader = "failed";
      })
      .addCase(updateLabTestDetails.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateLabTestDetails.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateLabTestDetails.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default labResultSlice.reducer;

export const { setFilters, resetLabResults } = labResultSlice.actions;
