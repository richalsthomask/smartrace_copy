import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface QualificationState {
  filters: any;
  message: string | null;
  error: string | null;
  fetchingStatus: string;
  qualificationCamels: any[];
  TotalRecords: number;
}

const initialState: QualificationState = {
  filters: {},
  message: null,
  error: null,
  fetchingStatus: "idle",
  qualificationCamels: [],
  TotalRecords: 1,
};

export const getQualifiedCamelList = createAsyncThunk(
  "qualification/getQualifiedCamelList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Camel/getQualifiedCamelList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const createNewQualification = createAsyncThunk(
  "qualification/createNewQualification",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createNewQualification",
        data
      );
      return response?.data;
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

export const bulkDeleteQualification = createAsyncThunk(
  "qualification/bulkDeleteQualification",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/bulkDeleteQualification",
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

export const bulkQualificationStatusUpdate = createAsyncThunk(
  "qualification/bulkQualificationStatusUpdate",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/bulkQualificationStatusUpdate",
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

export const qualificationStatusUpdate = createAsyncThunk(
  "qualification/qualificationStatusUpdate",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/qualificationStatusUpdate",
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

export const deleteQualification = createAsyncThunk(
  "qualification/deleteQualification",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/deleteQualification",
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

const qualificationSlice = createSlice({
  name: "qualification",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getQualifiedCamelList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getQualifiedCamelList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.qualificationCamels =
              action.payload.data.QualifiedCamels || [];
            state.TotalRecords = action.payload.data.TotalRecord;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getQualifiedCamelList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(createNewQualification.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createNewQualification.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createNewQualification.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(bulkDeleteQualification.pending, (state) => {
        state.message = null;
      })
      .addCase(
        bulkDeleteQualification.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const ids = _.split(action?.meta?.arg?.BulkIds, ",");
            _.forEach(ids, (id) =>
              _.remove(state.qualificationCamels, (camel) => camel.Id == id)
            );
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        bulkDeleteQualification.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(bulkQualificationStatusUpdate.pending, (state) => {
        state.message = null;
      })
      .addCase(
        bulkQualificationStatusUpdate.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        bulkQualificationStatusUpdate.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(qualificationStatusUpdate.pending, (state) => {
        state.message = null;
      })
      .addCase(
        qualificationStatusUpdate.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            const Id = action?.meta?.arg?.Id;
            const existingQualificationCamelIndex = _.findIndex(
              state.qualificationCamels,
              {
                Id,
              }
            );
            if (existingQualificationCamelIndex > -1) {
              const tempQualificationCamelList = [...state.qualificationCamels];
              const updatedObj = {
                ...tempQualificationCamelList[existingQualificationCamelIndex],
                Status:
                  tempQualificationCamelList[existingQualificationCamelIndex]
                    .Status === 1
                    ? 0
                    : 1,
              };
              state.qualificationCamels[existingQualificationCamelIndex] =
                updatedObj;
            }
          }
        }
      )
      .addCase(
        qualificationStatusUpdate.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(deleteQualification.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteQualification.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const id = action?.meta?.arg?.Id;
            _.remove(state.qualificationCamels, (camel) => camel.Id == id);
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        deleteQualification.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default qualificationSlice.reducer;
export const { setFilters } = qualificationSlice.actions;
