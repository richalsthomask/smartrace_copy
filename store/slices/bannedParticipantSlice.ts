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

export const createBanParticipant = createAsyncThunk(
  "bannedParticipant/createBanParticipant",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createBanParticipant",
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
      console.log("action", action);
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
      );
  },
});

export default bannedParticipantSlice.reducer;
export const { resetParticipant, setFilters } = bannedParticipantSlice.actions;
