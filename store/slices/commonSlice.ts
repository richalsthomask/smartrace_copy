import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface CommonState {
  camelsList: any[];
  participantsList: any[];
  camelListStatus: string;
  participantListStatus: string;
  message: string | null;
}

const initialState: CommonState = {
  camelsList: [],
  participantsList: [],
  camelListStatus: "idle",
  participantListStatus: "idle",
  message: null,
};

export const getCamelSearchList = createAsyncThunk(
  "common/getCamelSearchList",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getCamelSearchList", {
      params,
    });
    return response?.data;
  }
);

export const getParticipantSearchList = createAsyncThunk(
  "common/getParticipantSearchList",
  async (params: any) => {
    const response = await axiosInstance.get(
      "Common/getParticipantSearchList",
      {
        params,
      }
    );
    return response?.data;
  }
);

const commonSlice = createSlice({
  name: "common",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCamelSearchList.pending, (state) => {
        state.camelListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelSearchList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          const isSearch = action?.meta?.arg?.isSearch;
          state.camelListStatus = "succeeded";
          if (action.payload.data) {
            if (isSearch) {
              state.camelsList = action?.payload?.data?.Camels || [];
            } else {
              state.camelsList =
                [...state.camelsList, ...action?.payload?.data?.Camels] || [];
            }
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCamelSearchList.rejected, (state) => {
        state.camelListStatus = "failed";
      })
      .addCase(getParticipantSearchList.pending, (state) => {
        state.participantListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getParticipantSearchList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          const isSearch = action?.meta?.arg?.isSearch;
          state.participantListStatus = "succeeded";
          if (action.payload.data) {
            if (isSearch) {
              state.participantsList =
                action?.payload?.data?.Participants || [];
            } else {
              state.participantsList =
                [
                  ...state.participantsList,
                  ...action?.payload?.data?.Participants,
                ] || [];
            }
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getParticipantSearchList.rejected, (state) => {
        state.participantListStatus = "failed";
      });
  },
});

export default commonSlice.reducer;
