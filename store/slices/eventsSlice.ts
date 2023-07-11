import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface EventsState {
  eventListForRace: any[];
  eventListForRaceStatus: string;
  message: string | null;
}

const initialState: EventsState = {
  eventListForRace: [],
  eventListForRaceStatus: "idle",
  message: null,
};

export const getEventsListForRace = createAsyncThunk(
  "events/getEventsListForRace",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getEventsListForRace", {
      params,
    });
    return response?.data;
  }
);

const eventsSlice = createSlice({
  name: "events",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getEventsListForRace.pending, (state) => {
        state.eventListForRaceStatus = "loading";
        state.message = null;
      })
      .addCase(
        getEventsListForRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.eventListForRaceStatus = "succeeded";
          if (action.payload.data) {
            state.eventListForRace = action.payload.data.Events || [];
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getEventsListForRace.rejected, (state) => {
        state.eventListForRaceStatus = "failed";
      });
  },
});

export default eventsSlice.reducer;
