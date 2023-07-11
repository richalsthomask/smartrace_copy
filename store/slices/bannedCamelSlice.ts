import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";

// Define a type for the slice state
export interface BannedCamelState {
  bannedCamels: any[];
  bannedCamel: null;
  fetchingStatus: string;
  bannedCamelFetchingStatus: string;
  message: string | null;
  TotalRecord: number;
  filters: any;
  error: string | null;
}

const initialState: BannedCamelState = {
  bannedCamels: [],
  TotalRecord: 1,
  bannedCamel: null,
  fetchingStatus: "idle",
  bannedCamelFetchingStatus: "idle",
  message: null,
  filters: {},
  error: null,
};

export const getBannedCamels = createAsyncThunk(
  "bannedCamel/getBannedCamels",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Camel/getBannedCamels", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getBanTransactionById = createAsyncThunk(
  "bannedCamel/getBanTransactionById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Camel/getBanTransactionById", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const createBanTransaction = createAsyncThunk(
  "bannedCamel/createBanTransaction",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createBanTransaction",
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

export const updateBanTransaction = createAsyncThunk(
  "bannedCamel/updateBanTransaction",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/updateBanTransaction",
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

const bannedCamelSlice = createSlice({
  name: "bannedCamel",
  initialState,
  reducers: {
    resetCamel: (state) => {
      state.bannedCamel = null;
    },
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getBannedCamels.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getBannedCamels.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.bannedCamels = action.payload.data.BannedCamels || [];
            state.TotalRecord = action.payload.data.BannedCamels.length || 10;
            state.bannedCamels.length = action.payload.data.TotalRecord;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getBannedCamels.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getBanTransactionById.pending, (state) => {
        state.bannedCamelFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getBanTransactionById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.bannedCamelFetchingStatus = "succeeded";
          if (action.payload) {
            state.bannedCamel =
              action.payload.data.BanTransactionDetail || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getBanTransactionById.rejected, (state) => {
        state.bannedCamelFetchingStatus = "failed";
      })
      .addCase(createBanTransaction.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createBanTransaction.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createBanTransaction.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateBanTransaction.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateBanTransaction.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateBanTransaction.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default bannedCamelSlice.reducer;
export const { resetCamel, setFilters } = bannedCamelSlice.actions;
