import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";
import _ from "lodash";
import { logError } from "./errorLogSlice";

let adminDetails: any;
if (typeof window !== "undefined") {
  try {
    adminDetails = window.sessionStorage.getItem("smart_race_admin_details");
    if (typeof adminDetails === "string") {
      adminDetails = JSON.parse(adminDetails);
    }
  } catch (e) {
    adminDetails = null;
  }
}

// Define a type for the slice state
export interface EventsState {
  eventListForRace: any[];
  eventListForRaceStatus: string;
  raceListByEvent: any[];
  raceListByEventStatus: string;
  roundListByRace: any[];
  roundListByRaceStatus: string;
  events: any[];
  eventsStatus: string;
  races: any[];
  racesStatus: string;
  rounds: any[];
  roundsStatus: string;
  templateList: any[];
  templateListStatus: string;
  countOfPrizeForRound: number;
  countOfPrizeForRoundStatus: string;
  templateDetailList: any[];
  templateDetailListStatus: string;
  eventDetail: null;
  eventDetailStatus: string;
  raceDetail: null;
  raceDetailStatus: string;
  roundDetail: null;
  roundDetailStatus: string;
  templateDetails: null;
  templateDetailsStatus: string;
  message: string | null;
  TotalRecords: number;
  error: string | null;
}

const initialState: EventsState = {
  eventListForRace: [],
  eventListForRaceStatus: "idle",
  raceListByEvent: [],
  raceListByEventStatus: "idle",
  roundListByRace: [],
  roundListByRaceStatus: "idle",
  events: [],
  eventsStatus: "idle",
  races: [],
  racesStatus: "idle",
  rounds: [],
  roundsStatus: "idle",
  templateList: [],
  templateListStatus: "idle",
  countOfPrizeForRound: 0,
  countOfPrizeForRoundStatus: "idle",
  templateDetailList: [],
  templateDetailListStatus: "idle",
  eventDetail: null,
  eventDetailStatus: "idle",
  raceDetail: null,
  raceDetailStatus: "idle",
  roundDetail: null,
  roundDetailStatus: "idle",
  templateDetails: null,
  templateDetailsStatus: "idle",
  message: null,
  TotalRecords: 10,
  error: null,
};

export const getEventsList = createAsyncThunk(
  "events/getEventsList",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getEventsList", {
      params,
    });
    return response?.data;
  }
);

export const getEventsById = createAsyncThunk(
  "events/getEventsById",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getEventsById", {
      params,
    });
    return response?.data;
  }
);

export const getRaceByEvent = createAsyncThunk(
  "events/getRaceByEvent",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getRaceByEvent", {
      params,
    });
    return response?.data;
  }
);

export const getRaceByRaceId = createAsyncThunk(
  "events/getRaceByRaceId",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getRaceByRaceId", {
      params,
    });
    return response?.data;
  }
);

export const getRoundByRace = createAsyncThunk(
  "events/getRoundByRace",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getRoundByRace", {
      params,
    });
    return response?.data;
  }
);

export const getRoundByRoundId = createAsyncThunk(
  "events/getRoundByRoundId",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getRoundByRoundId", {
      params,
    });
    return response?.data;
  }
);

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

export const getTemplateList = createAsyncThunk(
  "events/getTemplateList",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getTemplateList", {
      params,
    });
    return response?.data;
  }
);

export const getCountOfPrizeForRound = createAsyncThunk(
  "events/getCountOfPrizeForRound",
  async (params: any) => {
    const response = await axiosInstance.get("Events/getCountOfPrizeForRound", {
      params,
    });
    return response?.data;
  }
);

export const getTemplateDetailsByTemplateId = createAsyncThunk(
  "events/getTemplateDetailsByTemplateId",
  async (params: any) => {
    const response = await axiosInstance.get(
      "Events/getTemplateDetailsByTemplateId",
      {
        params,
      }
    );
    return response?.data;
  }
);

export const getTemplateDetailsByDetailId = createAsyncThunk(
  "events/getTemplateDetailsByDetailId",
  async (params: any) => {
    const response = await axiosInstance.get(
      "Events/getTemplateDetailsByDetailId",
      {
        params,
      }
    );
    return response?.data;
  }
);

export const createEvent = createAsyncThunk(
  "events/createEvent",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/createEvent", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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
      dispatch(
        logError({
          message: JSON.stringify(error),
          userName: adminDetails?.UserName,
        })
      );
      return rejectWithValue(error?.response?.data);
    }
  }
);

export const updateEvents = createAsyncThunk(
  "events/updateEvents",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/updateEvents", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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
      dispatch(
        logError({
          message: JSON.stringify(error),
          userName: adminDetails?.UserName,
        })
      );
      return rejectWithValue(error?.response?.data);
    }
  }
);

export const createRaces = createAsyncThunk(
  "events/createRaces",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/createRaces", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const updateRaces = createAsyncThunk(
  "events/updateRaces",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/updateRaces", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const cancelRace = createAsyncThunk(
  "events/cancelRace",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/cancelRace", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const openRace = createAsyncThunk(
  "events/openRace",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/openRace", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const closeRace = createAsyncThunk(
  "events/closeRace",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/closeRace", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const deleteRace = createAsyncThunk(
  "events/deleteRace",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/deleteRace", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const deleteRoundTemplateDetails = createAsyncThunk(
  "events/deleteRoundTemplateDetails",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/deleteRoundTemplateDetails",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const deleteRoundTemplate = createAsyncThunk(
  "events/deleteRoundTemplate",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/deleteRoundTemplate",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const showHideRace = createAsyncThunk(
  "events/showHideRace",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/showHideRace", {
        Id: data?.Id,
      });
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const createRounds = createAsyncThunk(
  "events/createRounds",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/createRounds", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const updateRounds = createAsyncThunk(
  "events/updateRounds",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/updateRounds", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const openRound = createAsyncThunk(
  "events/openRound",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/openRound", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const closeRound = createAsyncThunk(
  "events/closeRound",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/closeRound", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const showHideRound = createAsyncThunk(
  "events/showHideRound",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/showHideRound", {
        Id: data?.IdLong,
      });
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const deleteRound = createAsyncThunk(
  "events/deleteRound",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/deleteRound", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const cancelRound = createAsyncThunk(
  "events/cancelRound",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/cancelRound", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const enableDisableVoteForRound = createAsyncThunk(
  "events/enableDisableVoteForRound",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/enableDisableVoteForRound",
        {
          Id: data?.IdLong,
        }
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const createRoundTemplate = createAsyncThunk(
  "events/createRoundTemplate",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/createRoundTemplate",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const updateRoundTemplate = createAsyncThunk(
  "events/updateRoundTemplate",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Events/updateRoundTemplate",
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
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

export const deleteEvents = createAsyncThunk(
  "events/deleteEvents",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Events/deleteEvents", data);
      if (response?.data?.success) {
        return response?.data;
      }
      dispatch(
        createNotification({
          message: response?.data?.message,
          type: "error",
        })
      );
      dispatch(
        logError({
          message: JSON.stringify(response),
          userName: adminDetails?.UserName,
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

const eventsSlice = createSlice({
  name: "events",
  initialState,
  reducers: {
    resetEventDetail: (state) => {
      state.eventDetail = null;
    },
    resetRaceDetail: (state) => {
      state.raceDetail = null;
    },
    resetRoundDetail: (state) => {
      state.roundDetail = null;
    },
    resetTemplateDetailList: (state) => {
      state.templateDetailList = [];
    },
    setFilteredEventListForRace: (state, action) => {
      state.eventListForRace = action.payload;
    },
    setFilteredRaceListByEvent: (state, action) => {
      state.raceListByEvent = action.payload;
    },
    setFilteredRoundListByRace: (state, action) => {
      state.roundListByRace = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getEventsList.pending, (state) => {
        state.eventsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getEventsList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.eventsStatus = "succeeded";
          if (action.payload.data) {
            state.events = action.payload.data.Events || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getEventsList.rejected, (state) => {
        state.eventsStatus = "failed";
      })
      .addCase(getEventsById.pending, (state) => {
        state.eventDetailStatus = "loading";
        state.message = null;
      })
      .addCase(
        getEventsById.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.eventDetailStatus = "succeeded";
          if (action.payload.data) {
            state.eventDetail = action.payload.data.EventDetail || null;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getEventsById.rejected, (state) => {
        state.eventDetailStatus = "failed";
      })
      .addCase(getRaceByEvent.pending, (state) => {
        state.racesStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRaceByEvent.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.racesStatus = "succeeded";
          if (action.payload.data) {
            state.races = action.payload.data.Races || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRaceByEvent.rejected, (state) => {
        state.racesStatus = "failed";
      })
      .addCase(getRaceByRaceId.pending, (state) => {
        state.raceDetailStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRaceByRaceId.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.raceDetailStatus = "succeeded";
          if (action.payload.data) {
            state.raceDetail = action.payload.data.RaceDetail || [];
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRaceByRaceId.rejected, (state) => {
        state.raceDetailStatus = "failed";
      })
      .addCase(getRoundByRace.pending, (state) => {
        state.roundsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRoundByRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.roundsStatus = "succeeded";
          if (action.payload.data) {
            state.rounds = action.payload.data.Rounds || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRoundByRace.rejected, (state) => {
        state.roundsStatus = "failed";
      })
      .addCase(getRoundByRoundId.pending, (state) => {
        state.roundDetailStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRoundByRoundId.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.roundDetailStatus = "succeeded";
          if (action.payload.data) {
            state.roundDetail = action.payload.data.RoundDetail || null;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRoundByRoundId.rejected, (state) => {
        state.roundDetailStatus = "failed";
      })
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
      .addCase(getTemplateList.pending, (state) => {
        state.templateListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTemplateList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.templateListStatus = "succeeded";
          if (action.payload.data) {
            state.templateList = action.payload.data.Templates || [];
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getTemplateList.rejected, (state) => {
        state.templateListStatus = "failed";
      })
      .addCase(getCountOfPrizeForRound.pending, (state) => {
        state.countOfPrizeForRoundStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCountOfPrizeForRound.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.countOfPrizeForRoundStatus = "succeeded";
          if (action.payload.data) {
            state.countOfPrizeForRound = action.payload.data || 0;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCountOfPrizeForRound.rejected, (state) => {
        state.countOfPrizeForRoundStatus = "failed";
      })
      .addCase(getTemplateDetailsByTemplateId.pending, (state) => {
        state.templateDetailListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTemplateDetailsByTemplateId.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.templateDetailListStatus = "succeeded";
          if (action.payload.data) {
            state.templateDetailList =
              action.payload.data.TemplateDetails || [];
            state.TotalRecords = action.payload.data.TotalRecord || 10;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getTemplateDetailsByTemplateId.rejected, (state) => {
        state.templateDetailListStatus = "failed";
      })
      .addCase(getTemplateDetailsByDetailId.pending, (state) => {
        state.templateDetailsStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTemplateDetailsByDetailId.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.templateDetailsStatus = "succeeded";
          if (action.payload.data) {
            state.templateDetails = action.payload.data.TemplateDetail || null;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getTemplateDetailsByDetailId.rejected, (state) => {
        state.templateDetailsStatus = "failed";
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
      })
      .addCase(createEvent.pending, (state) => {
        state.message = null;
      })
      .addCase(createEvent.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(createEvent.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(updateEvents.pending, (state) => {
        state.message = null;
      })
      .addCase(updateEvents.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(updateEvents.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(createRaces.pending, (state) => {
        state.message = null;
      })
      .addCase(createRaces.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(createRaces.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(updateRaces.pending, (state) => {
        state.message = null;
      })
      .addCase(updateRaces.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(updateRaces.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(createRounds.pending, (state) => {
        state.message = null;
      })
      .addCase(createRounds.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(createRounds.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(updateRounds.pending, (state) => {
        state.message = null;
      })
      .addCase(updateRounds.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(updateRounds.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(createRoundTemplate.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createRoundTemplate.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createRoundTemplate.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(updateRoundTemplate.pending, (state) => {
        state.message = null;
      })
      .addCase(
        updateRoundTemplate.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        updateRoundTemplate.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(cancelRace.pending, (state) => {
        state.message = null;
      })
      .addCase(
        cancelRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            const existingRaceIndex = _.findIndex(state.races, {
              Id,
            });
            if (existingRaceIndex > -1) {
              const tempRaces = [...state.races];
              const updatedObj = {
                ...tempRaces[existingRaceIndex],
                Status: 4,
              };
              state.races[existingRaceIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(cancelRace.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(openRace.pending, (state) => {
        state.message = null;
      })
      .addCase(
        openRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            const existingRaceIndex = _.findIndex(state.races, {
              Id,
            });
            if (existingRaceIndex > -1) {
              const tempRaces = [...state.races];
              const updatedObj = {
                ...tempRaces[existingRaceIndex],
                Status: 2,
              };
              state.races[existingRaceIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(openRace.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(closeRace.pending, (state) => {
        state.message = null;
      })
      .addCase(
        closeRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            const existingRaceIndex = _.findIndex(state.races, {
              Id,
            });
            if (existingRaceIndex > -1) {
              const tempRaces = [...state.races];
              const updatedObj = {
                ...tempRaces[existingRaceIndex],
                Status: 3,
              };
              state.races[existingRaceIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(closeRace.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(deleteRace.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            _.remove(state.races, (item) => item.Id == Id);
            state.message = action.payload.message;
          }
        }
      )
      .addCase(deleteRace.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(deleteRoundTemplateDetails.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteRoundTemplateDetails.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            _.remove(state.templateDetailList, (item) => item.Id == Id);
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        deleteRoundTemplateDetails.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(deleteRoundTemplate.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteRoundTemplate.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        deleteRoundTemplate.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(showHideRace.pending, (state) => {
        state.message = null;
      })
      .addCase(
        showHideRace.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            const existingRaceIndex = _.findIndex(state.races, {
              Id,
            });
            if (existingRaceIndex > -1) {
              const tempRaces = [...state.races];
              const updatedObj = {
                ...tempRaces[existingRaceIndex],
                IsHidden: action?.meta?.arg?.IsHidden ? false : true,
              };
              state.races[existingRaceIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(showHideRace.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(openRound.pending, (state) => {
        state.message = null;
      })
      .addCase(
        openRound.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const IdLong = action?.meta?.arg?.Id;
            const existingRoundIndex = _.findIndex(state.rounds, {
              IdLong,
            });
            if (existingRoundIndex > -1) {
              const tempRounds = [...state.rounds];
              const updatedObj = {
                ...tempRounds[existingRoundIndex],
                Status: 2,
              };
              state.rounds[existingRoundIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(openRound.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(closeRound.pending, (state) => {
        state.message = null;
      })
      .addCase(
        closeRound.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const IdLong = action?.meta?.arg?.Id;
            const existingRoundIndex = _.findIndex(state.rounds, {
              IdLong,
            });
            if (existingRoundIndex > -1) {
              const tempRounds = [...state.rounds];
              const updatedObj = {
                ...tempRounds[existingRoundIndex],
                Status: 3,
              };
              state.rounds[existingRoundIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(closeRound.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(showHideRound.pending, (state) => {
        state.message = null;
      })
      .addCase(
        showHideRound.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const IdLong = action?.meta?.arg?.IdLong;
            const existingRoundIndex = _.findIndex(state.rounds, {
              IdLong,
            });
            if (existingRoundIndex > -1) {
              const tempRounds = [...state.rounds];
              const updatedObj = {
                ...tempRounds[existingRoundIndex],
                IsHidden: action?.meta?.arg?.IsHidden ? false : true,
              };
              state.rounds[existingRoundIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(showHideRound.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(deleteRound.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteRound.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            _.remove(state.rounds, (item) => item.IdLong == Id);
            state.message = action.payload.message;
          }
        }
      )
      .addCase(deleteRound.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(cancelRound.pending, (state) => {
        state.message = null;
      })
      .addCase(
        cancelRound.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const IdLong = action?.meta?.arg?.Id;
            const existingRoundIndex = _.findIndex(state.rounds, {
              IdLong,
            });
            if (existingRoundIndex > -1) {
              const tempRounds = [...state.rounds];
              const updatedObj = {
                ...tempRounds[existingRoundIndex],
                Status: 4,
              };
              state.rounds[existingRoundIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(cancelRound.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(enableDisableVoteForRound.pending, (state) => {
        state.message = null;
      })
      .addCase(
        enableDisableVoteForRound.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const IdLong = action?.meta?.arg?.IdLong;
            const existingRoundIndex = _.findIndex(state.rounds, {
              IdLong,
            });
            if (existingRoundIndex > -1) {
              const tempRounds = [...state.rounds];
              const updatedObj = {
                ...tempRounds[existingRoundIndex],
                IsVoteAllowed: action?.meta?.arg?.IsVoteAllowed ? false : true,
              };
              state.rounds[existingRoundIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        enableDisableVoteForRound.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(deleteEvents.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteEvents.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            _.remove(state.events, (item) => item.Id == Id);
            state.message = action.payload.message;
          }
        }
      )
      .addCase(deleteEvents.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      });
  },
});

export default eventsSlice.reducer;

export const {
  resetEventDetail,
  resetRaceDetail,
  resetRoundDetail,
  resetTemplateDetailList,
  setFilteredEventListForRace,
  setFilteredRaceListByEvent,
  setFilteredRoundListByRace,
} = eventsSlice.actions;
