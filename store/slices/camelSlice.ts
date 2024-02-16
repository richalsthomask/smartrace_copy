import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";

// Define a type for the slice state
export interface CamelState {
  camels: any[];
  camel: null;
  fetchingStatus: string;
  camelFetchingStatus: string;
  message: string | null;
  TotalRecords: number;
  filters: any;
  error: string | null;
}

const initialState: CamelState = {
  camels: [],
  TotalRecords: 1,
  camel: null,
  fetchingStatus: "idle",
  camelFetchingStatus: "idle",
  message: null,
  filters: {},
  error: null,
};

export const getCamels = createAsyncThunk(
  "camel/getCamels",
  async (params: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("Camel/getCamels", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      if (error?.response?.status == 500) {
        dispatch(
          createNotification({
            message: error?.response?.data?.message,
            type: "error",
          })
        );
        return rejectWithValue(error?.response?.data);
      }
      return rejectWithValue(error?.response?.data);
    }
  }
);

export const getCamelDetailById = createAsyncThunk(
  "camel/getCamelDetailById",
  async (params: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("Camel/getCamelDetailById", {
        params,
      });
      return response?.data;
    } catch (error: any) {
      if (error?.response?.status == 500) {
        dispatch(
          createNotification({
            message: error?.response?.data?.message,
            type: "error",
          })
        );
        return rejectWithValue(error?.response?.data);
      }
    }
  }
);

export const createUpdateCamel = createAsyncThunk(
  "camel/createUpdateCamel",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Camel/createUpdateCamel",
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
          state.TotalRecords = action.payload.data.TotalRecord;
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
      })
      .addCase(createUpdateCamel.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createUpdateCamel.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createUpdateCamel.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default camelSlice.reducer;
export const { resetCamel, setFilters } = camelSlice.actions;
