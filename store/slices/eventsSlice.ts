import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface EventsState {
  eventListForRace: any[];
  eventListForRaceStatus: string;
  raceListByEvent: any[];
  raceListByEventStatus: string;
  roundListByRace: any[];
  roundListByRaceStatus: string;
  message: string | null;
}

const initialState: EventsState = {
  eventListForRace: [],
  eventListForRaceStatus: "idle",
  raceListByEvent: [],
  raceListByEventStatus: "idle",
  roundListByRace: [],
  roundListByRaceStatus: "idle",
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

export const getRaceListByEvent = createAsyncThunk(
  "events/getRaceListByEvent",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getRaceListByEvent", {
      params,
    });
    return response?.data;
  }
);

export const getRoundListByRace = createAsyncThunk(
  "events/getRoundListByRace",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getRoundListByRace", {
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
      })
      .addCase(getRaceListByEvent.pending, (state) => {
        state.raceListByEventStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRaceListByEvent.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.raceListByEventStatus = "succeeded";
          if (action.payload.data) {
            state.raceListByEvent = action.payload.data.Races || [];
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRaceListByEvent.rejected, (state) => {
        state.raceListByEventStatus = "failed";
      })
      .addCase(getRoundListByRace.pending, (state) => {
        state.roundListByRaceStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRoundListByRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.roundListByRaceStatus = "succeeded";
          if (action.payload.data) {
            state.roundListByRace = action.payload.data.Rounds || [];
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRoundListByRace.rejected, (state) => {
        state.roundListByRaceStatus = "failed";
      });
  },
});

export default eventsSlice.reducer;
