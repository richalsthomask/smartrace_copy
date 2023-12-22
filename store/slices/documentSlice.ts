import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";

// Define a type for the slice state
export interface DocumentState {
  documentTypeList: any[];
  documentTypeListStatus: string;
  message: string | null;
  error: string | null;
}

const initialState: DocumentState = {
  documentTypeList: [],
  documentTypeListStatus: "idle",
  message: null,
  error: null,
};

export const getDocumentType = createAsyncThunk(
  "document/getDocumentType",
  async (params: any) => {
    const response = await axiosInstance.get("Document/getDocumentType", {
      params,
    });
    return response?.data;
  }
);

export const createUpdateDocument = createAsyncThunk(
  "document/createUpdateDocument",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Document/createUpdateDocument",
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

const documentSlice = createSlice({
  name: "document",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getDocumentType.pending, (state) => {
        state.documentTypeListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getDocumentType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.documentTypeListStatus = "succeeded";
          if (action.payload.data) {
            state.documentTypeList = action?.payload?.data || [];
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getDocumentType.rejected, (state) => {
        state.documentTypeListStatus = "failed";
      })
      .addCase(createUpdateDocument.pending, (state) => {
        state.message = null;
      })
      .addCase(
        createUpdateDocument.fulfilled,
        (state, action: PayloadAction<any>) => {
          if (action.payload) {
            state.message = action.payload.message;
          }
        }
      )
      .addCase(
        createUpdateDocument.rejected,
        (state, action: PayloadAction<any>) => {
          state.error = action?.payload;
          state.message = action?.payload?.Message;
        }
      );
  },
});

export default documentSlice.reducer;
