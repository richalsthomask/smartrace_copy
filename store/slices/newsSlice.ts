import _ from "lodash";
import axiosInstance from "../../apis";
import { createNotification } from "./toastNotificationSlice";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface NewsState {
  newsList: any[];
  newsListStatus: string;
  TotalRecords: number;
  message: string | null;
  error: string | null;
}

const initialState: NewsState = {
  newsList: [],
  newsListStatus: "idle",
  TotalRecords: 1,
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

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {},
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
      });
  },
});

export default newsSlice.reducer;
