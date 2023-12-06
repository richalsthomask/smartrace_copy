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
<<<<<<< HEAD
  labTestDetails: null;
  labTestDetailsStatus: string;
=======
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
  TotalRecords: number;
  message: string | null;
  filters: any;
  error: string | null;
}

const initialState: LabRegistrationState = {
  labResults: [],
  labResultsStatus: "idle",
  labSubstanceListByType: [],
  labSubstanceListByTypeStatus: "idle",
<<<<<<< HEAD
  labTestDetails: null,
  labTestDetailsStatus: "idle",
=======
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
  TotalRecords: 1,
  message: null,
  filters: {},
  error: null,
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

<<<<<<< HEAD
export const getLabTestDetailsById = createAsyncThunk(
  "labResult/getLabTestDetailsById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Result/getLabTestDetailsById", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

=======
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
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

const labResultSlice = createSlice({
  name: "labResult",
  initialState,
  reducers: {
    setFilters: (state, action) => {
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
<<<<<<< HEAD
      .addCase(getLabTestDetailsById.pending, (state) => {
        state.labTestDetailsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getLabTestDetailsById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.labTestDetailsStatus = "succeeded";
          if (action.payload) {
            state.labTestDetails =
              action?.payload?.data?.LabTestDetails || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getLabTestDetailsById.rejected, (state) => {
        state.labTestDetailsStatus = "failed";
      })
=======
>>>>>>> e80a45f9c41f0f355603f3625e9249f3d28ad238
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
      );
  },
});

export default labResultSlice.reducer;

export const { setFilters, resetLabResults } = labResultSlice.actions;
