import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface BannedParticipantState {
  bannedParticipants: any[];
  fetchingStatus: string;
  bannedParticipant: null;
  bannedParticipantFetchingStatus: string;
  message: string | null;
  TotalRecords: number;
  filters: any;
  error: string | null;
}

const initialState: BannedParticipantState = {
  bannedParticipants: [],
  TotalRecords: 1,
  fetchingStatus: "idle",
  bannedParticipantFetchingStatus: "idle",
  bannedParticipant: null,
  message: null,
  filters: {
    participantId: "",
    createdDateFrom: "",
    createdDateTo: "",
  },
  error: null,
};

export const getBannedParticipants = createAsyncThunk(
  "bannedParticipant/getBannedParticipants",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Participants/getBannedParticipants",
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

export const createBanParticipant = createAsyncThunk(
  "bannedParticipant/createBanParticipant",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Participants/createBanParticipant",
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
        "Participants/updateBanTransaction",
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

export const deleteBanTransaction = createAsyncThunk(
  "bannedParticipant/deleteBanTransaction",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Participants/deleteBanTransaction",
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

const bannedParticipantSlice = createSlice({
  name: "bannedParticipant",
  initialState,
  reducers: {
    resetParticipant: (state) => {
      state.bannedParticipant = null;
    },
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getBannedParticipants.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getBannedParticipants.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.bannedParticipants =
              action.payload.data.BannedParticipants || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getBannedParticipants.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getBanTransactionById.pending, (state) => {
        state.bannedParticipantFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getBanTransactionById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.bannedParticipantFetchingStatus = "succeeded";
          if (action.payload) {
            state.bannedParticipant =
              action.payload.data.BanTransactionDetail || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getBanTransactionById.rejected, (state) => {
        state.bannedParticipantFetchingStatus = "failed";
      })
      .addCase(createBanParticipant.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createBanParticipant.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createBanParticipant.rejected,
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
      )
      .addCase(deleteBanTransaction.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteBanTransaction.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            const id = action?.meta?.arg?.Id;
            _.remove(
              state.bannedParticipants,
              (participant) => participant.Id == id
            );
          }
        }
      )
      .addCase(
        deleteBanTransaction.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default bannedParticipantSlice.reducer;
export const { resetParticipant, setFilters } = bannedParticipantSlice.actions;
