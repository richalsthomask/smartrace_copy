import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface ParticipantState {
  participants: any[];
  fetchingStatus: string;
  participant: null;
  participantFetchingStatus: string;
  message: string | null;
  TotalRecords: number;
  filters: any;
  error: string | null;
}

const initialState: ParticipantState = {
  participants: [],
  TotalRecords: 1,
  fetchingStatus: "idle",
  participantFetchingStatus: "idle",
  participant: null,
  message: null,
  filters: {
    participantId: "",
  },
  error: null,
};

export const getParticipantList = createAsyncThunk(
  "participant/getParticipantList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Participants/getParticipantList",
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

export const getParticipantsDetailById = createAsyncThunk(
  "participant/getParticipantsDetailById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get(
        "Participants/getParticipantsDetailById",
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

export const createNewParticipant = createAsyncThunk(
  "participant/createNewParticipant",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Participants/createNewParticipant",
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

export const updateParticipant = createAsyncThunk(
  "participant/updateParticipant",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Participants/updateParticipant",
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

const participantSlice = createSlice({
  name: "participant",
  initialState,
  reducers: {
    resetParticipant: (state) => {
      state.participant = null;
    },
    setFilters: (state, action) => {
      console.log("action", action);
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getParticipantList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getParticipantList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.participants = action.payload.data.Participants || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getParticipantList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getParticipantsDetailById.pending, (state) => {
        state.participantFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getParticipantsDetailById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.participantFetchingStatus = "succeeded";
          if (action.payload) {
            state.participant = action.payload.data.ParticipantsDetails || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getParticipantsDetailById.rejected, (state) => {
        state.participantFetchingStatus = "failed";
      })
      .addCase(createNewParticipant.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createNewParticipant.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createNewParticipant.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateParticipant.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateParticipant.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateParticipant.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default participantSlice.reducer;
export const { resetParticipant, setFilters } = participantSlice.actions;
