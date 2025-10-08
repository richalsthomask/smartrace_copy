import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createNotification } from "./toastNotificationSlice";
import _ from "lodash";

// Define a type for the slice state
export interface DocumentState {
  documentTypeList: any[];
  documentTypeListStatus: string;
  documentSourceList: any[];
  documentSourceListStatus: string;
  documentList: any[];
  documentListStatus: string;
  TotalRecords: number;
  message: string | null;
  error: string | null;
}

const initialState: DocumentState = {
  documentTypeList: [],
  documentTypeListStatus: "idle",
  documentSourceList: [],
  documentSourceListStatus: "idle",
  documentList: [],
  documentListStatus: "idle",
  TotalRecords: 1,
  message: null,
  error: null,
};

export const getDocumentList = createAsyncThunk(
  "document/getDocumentList",
  async (params: any) => {
    const response = await axiosInstance.get("Document/getDocumentList", {
      params,
    });
    return response?.data;
  }
);

export const getDocumentSource = createAsyncThunk(
  "document/getDocumentSource",
  async (params: any) => {
    const response = await axiosInstance.get("Document/getDocumentSource", {
      params,
    });
    return response?.data;
  }
);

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

export const deleteDocument = createAsyncThunk(
  "document/deleteDocument",
  async (data: any, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "Document/deleteDocument",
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
      .addCase(getDocumentList.pending, (state) => {
        state.documentListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getDocumentList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.documentListStatus = "succeeded";
          if (action.payload.data) {
            state.documentList = action?.payload?.data?.Documents || [];
            state.TotalRecords = action.payload.data.TotalRecord;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getDocumentList.rejected, (state) => {
        state.documentListStatus = "failed";
      })
      .addCase(getDocumentSource.pending, (state) => {
        state.documentSourceListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getDocumentSource.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.documentSourceListStatus = "succeeded";
          if (action.payload.data) {
            state.documentSourceList = action?.payload?.data || [];
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getDocumentSource.rejected, (state) => {
        state.documentSourceListStatus = "failed";
      })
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
      )
      .addCase(deleteDocument.pending, (state) => {
        state.message = null;
      })
      .addCase(
        deleteDocument.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          if (action.payload) {
            state.message = action.payload.message;
            const id = action?.meta?.arg?.Id;
            _.remove(state.documentList, (document) => document.Id == id);
          }
        }
      )
      .addCase(deleteDocument.rejected, (state, action: PayloadAction<any>) => {
        state.error = action?.payload;
        state.message = action?.payload?.Message;
      });
  },
});

export default documentSlice.reducer;
