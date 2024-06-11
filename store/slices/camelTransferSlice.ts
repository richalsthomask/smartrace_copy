import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";
import dayjs from "dayjs";

// Define a type for the slice state
export interface CamelTransferState {
  camelTransferHistoryList: any[];
  fetchingStatus: string;
  message: string | null;
  TotalRecords: number;
  filters: any;
  error: string | null;
}

const initialState: CamelTransferState = {
  camelTransferHistoryList: [],
  TotalRecords: 1,
  fetchingStatus: "idle",
  message: null,
  filters: {
    transferType: "",
    microchipNumber: "",
    fromOwnerId: "",
    toOwnerId: "",
    periodFrom: dayjs().subtract(1, "months"),
    periodTo: dayjs(),
  },
  error: null,
};

export const getCamelTransferHistory = createAsyncThunk(
  "camelTransfer/getCamelTransferHistory",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Camel/getCamelTransferHistory",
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

export const verifyCamelTransfer = createAsyncThunk(
  "camelTransfer/verifyCamelTransfer",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/verifyCamelTransfer",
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

const camelTransferSlice = createSlice({
  name: "camelTransfer",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCamelTransferHistory.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelTransferHistory.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.camelTransferHistoryList =
              action.payload.data.CamelTransferHistory || [];
            state.TotalRecords = action.payload.data.TotalRecord;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getCamelTransferHistory.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(verifyCamelTransfer.pending, (state) => {
        state.message = null;
      })
      .addCase(
        verifyCamelTransfer.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        verifyCamelTransfer.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default camelTransferSlice.reducer;
export const { setFilters } = camelTransferSlice.actions;
