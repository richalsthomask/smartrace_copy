import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface VideoState {
  videoList: any[];
  videoListStatus: string;
  TotalRecords: number;
  selectedVideo: any | null;
  message: string | null;
  error: string | null;
}

const initialState: VideoState = {
  videoList: [],
  videoListStatus: "idle",
  TotalRecords: 1,
  selectedVideo: null,
  message: null,
  error: null,
};

export const getVideoList = createAsyncThunk(
  "video/getVideoList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Media/getVideoList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const createVideo = createAsyncThunk(
  "video/createVideo",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Media/createVideo", data);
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

export const updateVideo = createAsyncThunk(
  "video/updateVideo",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Media/updateVideo", data);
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

export const activateInActivateVideo = createAsyncThunk(
  "video/activateInActivateVideo",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Media/activateInActivateVideo",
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

const videoSlice = createSlice({
  name: "video",
  initialState,
  reducers: {
    setSelectedVideo: (state, action) => {
      state.selectedVideo = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getVideoList.pending, (state) => {
        state.videoListStatus = "loading";
        state.message = null;
      })
      .addCase(getVideoList.fulfilled, (state, action: PayloadAction<any>) => {
        state.videoListStatus = "succeeded";
        if (action.payload) {
          state.videoList = action?.payload?.data?.Video || [];
          state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
          state.message = action.payload.message;
        }
      })
      .addCase(getVideoList.rejected, (state) => {
        state.videoListStatus = "failed";
      })
      .addCase(createVideo.pending, (state) => {
        state.message = null;
      })
      .addCase(createVideo.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(createVideo.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(updateVideo.pending, (state) => {
        state.message = null;
      })
      .addCase(updateVideo.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(updateVideo.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(activateInActivateVideo.pending, (state) => {
        state.message = null;
      })
      .addCase(
        activateInActivateVideo.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            const Id = action?.meta?.arg?.Id;
            const existingVideoIndex = _.findIndex(state.videoList, {
              Id,
            });
            if (existingVideoIndex > -1) {
              const tempVideoList = [...state.videoList];
              const updatedObj = {
                ...tempVideoList[existingVideoIndex],
                IsActive: tempVideoList[existingVideoIndex].IsActive
                  ? false
                  : true,
              };
              state.videoList[existingVideoIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        activateInActivateVideo.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default videoSlice.reducer;

export const { setSelectedVideo } = videoSlice.actions;
