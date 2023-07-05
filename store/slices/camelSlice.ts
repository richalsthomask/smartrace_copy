import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface CamelState {
  camels: any[];
  camel: null;
  fetchingStatus: string;
  camelFetchingStatus: string;
  message: string | null;
  TotalRecord: number;
  filters: any;
}

const initialState: CamelState = {
  camels: [],
  TotalRecord: 1,
  camel: null,
  fetchingStatus: "idle",
  camelFetchingStatus: "idle",
  message: null,
  filters: {},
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

export const getCamelDetailById = createAsyncThunk(
  "camel/getCamelDetailById",
  async (params: any) => {
    try {
      const response = await axiosInstance.get("Camel/getCamelDetailById", {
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
  reducers: {
    resetCamel: (state) => {
      state.camel = null;
    },
    setFilters: (state, action) => {
      state.filters = action?.payload;
    },
  },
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
          state.TotalRecord = action.payload.data.Camels.length || 10;
          state.camels.length = action.payload.data.TotalRecord;
          state.message = action.payload.message;
        }
      })
      .addCase(getCamels.rejected, (state) => {
        state.fetchingStatus = "failed";
      })
      .addCase(getCamelDetailById.pending, (state) => {
        state.camelFetchingStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelDetailById.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.camelFetchingStatus = "succeeded";
          if (action.payload) {
            state.camel = action.payload.data.CamelDetails || null;
            state.message = action.payload.message;
          }
        }
      )
      .addCase(getCamelDetailById.rejected, (state) => {
        state.camelFetchingStatus = "failed";
      });
  },
});

export default camelSlice.reducer;
export const { resetCamel, setFilters } = camelSlice.actions;
