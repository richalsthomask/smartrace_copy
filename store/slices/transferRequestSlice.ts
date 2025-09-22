import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";

// Define a type for the slice state
export interface TransferRequestState {
  transferRequests: any[];
  fetchingStatus: string;
  transferRequestDashboardCounts: any;
  transferRequestDashboardCountsFetchingStatus: string;
  transferDocumentList: any[];
  transferDocumentListStatus: string;
  verifyRejectReasonList: any[];
  verifyRejectReasonListFetchingStatus: string;
  transferConfig: any;
  transferConfigFetchingStatus: string;
  TotalRecords: number;
  message: string | null;
  error: string | null;
}

const initialState: TransferRequestState = {
  transferRequests: [],
  fetchingStatus: "idle",
  transferRequestDashboardCounts: null,
  transferRequestDashboardCountsFetchingStatus: "idle",
  transferDocumentList: [],
  transferDocumentListStatus: "idle",
  verifyRejectReasonList: [],
  verifyRejectReasonListFetchingStatus: "idle",
  transferConfig: null,
  transferConfigFetchingStatus: "idle",
  TotalRecords: 1,
  message: null,
  error: null,
};

export const getTransferRequestList = createAsyncThunk(
  "transferRequest/getTransferRequestList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getTransferRequestList",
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

export const getVerifyRejectReason = createAsyncThunk(
  "transferRequest/getVerifyRejectReason",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getVerifyRejectReason",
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

export const getTransferDashBoard = createAsyncThunk(
  "transferRequest/getTransferDashBoard",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getTransferDashBoard",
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

export const verifyTransferRequest = createAsyncThunk(
  "transferRequest/verifyTransferRequest",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/verifyTransferRequest",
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

export const getTransferDocumentList = createAsyncThunk(
  "transferRequest/getTransferDocumentList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getTransferDocumentTypeList",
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

export const getTransferConfigByType = createAsyncThunk(
  "transferRequest/getTransferConfigByType",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Services/getTransferConfigByType",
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

export const updateTransferConfig = createAsyncThunk(
  "transferRequest/updateTransferConfig",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/updateTransferConfig",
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

export const publishRejectTransferRequest = createAsyncThunk(
  "transferRequest/publishRejectTransferRequest",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/publishRejectTransferRequest",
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

const transferRequestSlice = createSlice({
  name: "transferRequest",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTransferRequestList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTransferRequestList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.transferRequests = action.payload.data.TransferRequests || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTransferRequestList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getVerifyRejectReason.pending, (state) => {
        state.verifyRejectReasonListFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getVerifyRejectReason.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.verifyRejectReasonListFetchingStatus = "succeeded";
          if (action.payload) {
            state.verifyRejectReasonList = action.payload.data || [];
          }
        }
      )
      .addCase(getVerifyRejectReason.rejected, (state) => {
        state.verifyRejectReasonListFetchingStatus = "failed";
      })
      .addCase(getTransferDashBoard.pending, (state) => {
        state.transferRequestDashboardCountsFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTransferDashBoard.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.transferRequestDashboardCountsFetchingStatus = "succeeded";
          if (action.payload) {
            state.transferRequestDashboardCounts = action.payload.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTransferDashBoard.rejected, (state) => {
        state.transferRequestDashboardCountsFetchingStatus = "failed";
      })
      .addCase(verifyTransferRequest.pending, (state) => {
        state.message = null;
      })
      .addCase(
        verifyTransferRequest.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        verifyTransferRequest.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(getTransferDocumentList.pending, (state) => {
        state.transferDocumentListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTransferDocumentList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.transferDocumentListStatus = "succeeded";
          if (action.payload) {
            state.transferDocumentList = action.payload.data || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTransferDocumentList.rejected, (state) => {
        state.transferDocumentListStatus = "failed";
      })
      .addCase(getTransferConfigByType.pending, (state) => {
        state.transferConfigFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTransferConfigByType.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.transferConfigFetchingStatus = "succeeded";
          if (action.payload) {
            state.transferConfig =
              action.payload.data?.TransferConfiguration || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getTransferConfigByType.rejected, (state) => {
        state.transferConfigFetchingStatus = "failed";
      })
      .addCase(updateTransferConfig.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateTransferConfig.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateTransferConfig.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(publishRejectTransferRequest.pending, (state) => {
        state.message = null;
      })
      .addCase(
        publishRejectTransferRequest.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        publishRejectTransferRequest.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default transferRequestSlice.reducer;
