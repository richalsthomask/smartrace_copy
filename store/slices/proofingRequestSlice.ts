import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";

// Define a type for the slice state
export interface ProofingRequestState {
  proofinRequests: any[];
  fetchingStatus: string;
  proofingCamels: any[];
  proofingCamelsFetchingStatus: string;
  TotalRecords: number;
  message: string | null;
  error: string | null;
}

const initialState: ProofingRequestState = {
  proofinRequests: [],
  fetchingStatus: "idle",
  proofingCamels: [],
  proofingCamelsFetchingStatus: "idle",
  TotalRecords: 1,
  message: null,
  error: null,
};

export const getProofingList = createAsyncThunk(
  "proofingRequest/getProofingList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Services/getProofingList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const getProofingCamels = createAsyncThunk(
  "proofingRequest/getProofingCamels",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Services/getProofingCamels", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const cancelProofingRequest = createAsyncThunk(
  "proofingRequest/cancelProofingRequest",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Services/cancelProofingRequest",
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

const proofinRequestSlice = createSlice({
  name: "proofingRequest",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProofingList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getProofingList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.proofinRequests = action.payload.data.ProofingRequests || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getProofingList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getProofingCamels.pending, (state) => {
        state.proofingCamelsFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getProofingCamels.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.proofingCamelsFetchingStatus = "succeeded";
          if (action.payload) {
            state.proofingCamels = action.payload.data.ProofingCamels || [];
            // state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getProofingCamels.rejected, (state) => {
        state.proofingCamelsFetchingStatus = "failed";
      })
      .addCase(cancelProofingRequest.pending, (state) => {
        state.message = null;
      })
      .addCase(
        cancelProofingRequest.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        cancelProofingRequest.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default proofinRequestSlice.reducer;
