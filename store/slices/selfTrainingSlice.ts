import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface SelfTrainingState {
  filters: any;
  message: string | null;
  error: string | null;
  fetchingStatus: string;
  selfTrainCamels: any[];
  TotalRecords: number;
}

const initialState: SelfTrainingState = {
  filters: {},
  message: null,
  error: null,
  fetchingStatus: "idle",
  selfTrainCamels: [],
  TotalRecords: 1,
};

export const getSelfTrainList = createAsyncThunk(
  "selfTraining/getSelfTrainList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Camel/getSelfTrainList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const createNewSelfTrain = createAsyncThunk(
  "selfTraining/createNewSelfTrain",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createNewSelfTrain",
        data
      );
      return response?.data;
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

export const deleteSelfTrainCamel = createAsyncThunk(
  "qualification/deleteSelfTrainCamel",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/deleteSelfTrainCamel",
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
const selfTrainingSlice = createSlice({
  name: "selfTraining",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSelfTrainList.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getSelfTrainList.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.fetchingStatus = "succeeded";
          if (action.payload) {
            state.selfTrainCamels = action.payload.data.SelfTrainCamels || [];
            state.TotalRecords = action.payload.data.TotalRecord;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getSelfTrainList.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(createNewSelfTrain.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createNewSelfTrain.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createNewSelfTrain.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      )
      .addCase(deleteSelfTrainCamel.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteSelfTrainCamel.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            const Id = action?.meta?.arg?.Id;
            const existingSelfTrainCamelIndex = _.findIndex(
              state.selfTrainCamels,
              {
                Id,
              }
            );
            if (existingSelfTrainCamelIndex > -1) {
              const tempSelfTrainCamels = [...state.selfTrainCamels];
              const updatedObj = {
                ...tempSelfTrainCamels[existingSelfTrainCamelIndex],
                Status: 0,
              };
              state.selfTrainCamels[existingSelfTrainCamelIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        deleteSelfTrainCamel.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default selfTrainingSlice.reducer;
export const { setFilters } = selfTrainingSlice.actions;
