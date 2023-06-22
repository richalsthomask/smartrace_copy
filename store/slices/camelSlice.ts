import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface CamelState {
  camels: any[];
  fetchingStatus: string;
  message: string | null;
}

const initialState: CamelState = {
  camels: [],
  fetchingStatus: "idle",
  message: null,
};

export const getCamels = createAsyncThunk(
  "camel/getCamels",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Camel/getCamels", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      throw error; // Rethrow the error to propagate it to the rejected case
    }
  }
);

const camelSlice = createSlice({
  name: "camel",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCamels.pending, (state) => {
        state.fetchingStatus = "loading";
        state.message = null;
      })
      .addCase(getCamels.fulfilled, (state, action: PayloadAction<any>) => {
        state.fetchingStatus = "succeeded";
        if (action.payload) {
          state.camels = action.payload.data.Camels || [];
          state.message = action.payload.message;
        }
      })
      .addCase(getCamels.rejected, (state) => {
        state.fetchingStatus = "failed";
      });
  },
});

export default camelSlice.reducer;
