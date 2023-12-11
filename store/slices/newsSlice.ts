import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface NewsState {
  newsList: any[];
  newsListStatus: string;
  TotalRecords: number;
  selectedNews: any | null;
  message: string | null;
  error: string | null;
}

const initialState: NewsState = {
  newsList: [],
  newsListStatus: "idle",
  TotalRecords: 1,
  selectedNews: null,
  message: null,
  error: null,
};

export const getNewsList = createAsyncThunk(
  "news/getNewsList",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Media/getNewsList", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

export const createNews = createAsyncThunk(
  "news/createNews",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Media/createNews", data);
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

export const updateNews = createAsyncThunk(
  "news/updateNews",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("Media/updateNews", data);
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

export const activateInActivateNews = createAsyncThunk(
  "news/activateInActivateNews",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Media/activateInActivateNews",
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

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {
    setSelectedNews: (state, action) => {
      state.selectedNews = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getNewsList.pending, (state) => {
        state.newsListStatus = "loading";
        state.message = null;
      })
      .addCase(getNewsList.fulfilled, (state, action: PayloadAction<any>) => {
        state.newsListStatus = "succeeded";
        if (action.payload) {
          state.newsList = action?.payload?.data?.News || [];
          state.TotalRecords = action?.payload?.data?.TotalRecord || 10;
          state.message = action.payload.message;
        }
      })
      .addCase(getNewsList.rejected, (state) => {
        state.newsListStatus = "failed";
      })
      .addCase(createNews.pending, (state) => {
        state.message = null;
      })
      .addCase(createNews.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(createNews.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(updateNews.pending, (state) => {
        state.message = null;
      })
      .addCase(updateNews.fulfilled, (state, action: PayloadAction<any>) => {
        if (action.payload) {
          state.message = action.payload.message;
        }
      })
      .addCase(updateNews.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      })
      .addCase(activateInActivateNews.pending, (state) => {
        state.message = null;
      })
      .addCase(
        activateInActivateNews.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            const Id = action?.meta?.arg?.Id;
            const existingNewsIndex = _.findIndex(state.newsList, {
              Id,
            });
            if (existingNewsIndex > -1) {
              const tempNewsList = [...state.newsList];
              const updatedObj = {
                ...tempNewsList[existingNewsIndex],
                IsActive: tempNewsList[existingNewsIndex].IsActive
                  ? false
                  : true,
              };
              state.newsList[existingNewsIndex] = updatedObj;
            }
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        activateInActivateNews.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default newsSlice.reducer;

export const { setSelectedNews } = newsSlice.actions;
