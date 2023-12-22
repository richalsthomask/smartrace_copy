import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface BannedCamelState {
  trophyQualifiedCamels: any[];
  fetchingStatus: string;
  statusUpdateLoader: string;
  message: string | null;
  TotalRecords: number;
  filters: any;
  error: string | null;
}

const initialState: BannedCamelState = {
  trophyQualifiedCamels: [],
  TotalRecords: 1,
  fetchingStatus: "idle",
  statusUpdateLoader: "idle",
  message: null,
  filters: {},
  error: null,
};

export const getTrophyQualifiedCamelList = createAsyncThunk(
  "trophyQualification/getTrophyQualifiedCamelList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Camel/getTrophyQualifiedCamelList",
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

export const createNewTrophyQualification = createAsyncThunk(
  "trophyQualification/createNewTrophyQualification",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createNewTrophyQualification",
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

export const bulkDeleteTrophyQualification = createAsyncThunk(
  "trophyQualification/bulkDeleteTrophyQualification",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/bulkDeleteTrophyQualification",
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

export const deleteTrophyQualification = createAsyncThunk(
  "trophyQualification/deleteTrophyQualification",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/deleteTrophyQualification",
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

export const trophyQualificationStatusUpdate = createAsyncThunk(
  "trophyQualification/trophyQualificationStatusUpdate",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/trophyQualificationStatusUpdate",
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

const trophyQualificationSlice = createSlice({
  name: "trophyQualification",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTrophyQualifiedCamelList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTrophyQualifiedCamelList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.trophyQualifiedCamels =
              action.payload.data.TrophyQualifiedCamels || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTrophyQualifiedCamelList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(createNewTrophyQualification.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createNewTrophyQualification.fulfilled,
        (state, action: PayloadAction<any>) => {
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
      .addCase(bulkDeleteTrophyQualification.pending, (state) => {
        state.message = null;
      })
      .addCase(
        bulkDeleteTrophyQualification.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const ids = _.split(action?.meta?.arg?.BulkIds, ";");
            const integerArray = ids.map((element) => parseInt(element));
            const updatedCamels = state.trophyQualifiedCamels.filter(
              (camel) => !integerArray.includes(camel.IdLong)
            );
            state.trophyQualifiedCamels = updatedCamels;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        bulkDeleteTrophyQualification.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(deleteTrophyQualification.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteTrophyQualification.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const id = action?.meta?.arg?.Id;
            _.remove(
              state.trophyQualifiedCamels,
              (camel) => camel.IdLong == id
            );
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        deleteTrophyQualification.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(trophyQualificationStatusUpdate.pending, (state) => {
        state.message = null;
        state.statusUpdateLoader = "loading";
      })
      .addCase(
        trophyQualificationStatusUpdate.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.statusUpdateLoader = "succeeded";
          if (action.payload) {
            const id = action?.meta?.arg?.Id;
            const existingTrophyQualifiedCamelsIndex = _.findIndex(
              state.trophyQualifiedCamels,
              {
                IdLong: id,
              }
            );
            if (existingTrophyQualifiedCamelsIndex > -1) {
              const tempTrophyQualifiedCamels = [
                ...state.trophyQualifiedCamels,
              ];
              const updatedObj = {
                ...tempTrophyQualifiedCamels[
                  existingTrophyQualifiedCamelsIndex
                ],
                Status:
                  tempTrophyQualifiedCamels[existingTrophyQualifiedCamelsIndex]
                    ?.Status === 1
                    ? 0
                    : 1,
              };
              state.trophyQualifiedCamels[existingTrophyQualifiedCamelsIndex] =
                updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        trophyQualificationStatusUpdate.rejected,
        (state, action: PayloadAction<any>) => {
          state.statusUpdateLoader = "failed";
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default trophyQualificationSlice.reducer;
export const { setFilters } = trophyQualificationSlice.actions;
