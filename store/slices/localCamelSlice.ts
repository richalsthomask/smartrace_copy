import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface BannedCamelState {
  localCamels: any[];
  fetchingStatus: string;
  message: string | null;
  TotalRecord: number;
  filters: any;
  error: string | null;
}

const initialState: BannedCamelState = {
  localCamels: [],
  TotalRecord: 1,
  fetchingStatus: "idle",
  message: null,
  filters: {},
  error: null,
};

export const getLocalCamels = createAsyncThunk(
  "localCamel/getLocalCamels",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Camel/getLocalCamels", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const deleteLocalCamels = createAsyncThunk(
  "localCamel/deleteLocalCamels",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/deleteLocalCamels",
        data
      );
      console.log("response", response);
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
      console.log("response", error, error?.response);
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

export const createLocalCamels = createAsyncThunk(
  "localCamel/createLocalCamels",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createLocalCamels",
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

const localCamelSlice = createSlice({
  name: "localCamel",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getLocalCamels.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getLocalCamels.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.localCamels = action.payload.data.LocalCamels || [];
            state.TotalRecord = action.payload.data.LocalCamels.length || 10;
            state.localCamels.length = action.payload.data.TotalRecord;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getLocalCamels.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(deleteLocalCamels.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteLocalCamels.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            console.log("action ful bul de", action);
            const id = action?.meta?.arg?.Id;
            _.remove(state.localCamels, (camel) => camel.Id == id);
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        deleteLocalCamels.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(createLocalCamels.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createLocalCamels.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createLocalCamels.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default localCamelSlice.reducer;
export const { setFilters } = localCamelSlice.actions;
