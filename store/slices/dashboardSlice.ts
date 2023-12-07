import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface CommonState {
  bannedCamelsList: any[];
  bannedCamelsListStatus: string;
  bannedParticipantsList: any[];
  bannedParticipantsListStatus: string;
  dashboardCount: null;
  dashboardCountStatus: string;
  message: string | null;
}

const initialState: CommonState = {
  bannedCamelsList: [],
  bannedCamelsListStatus: "idle",
  bannedParticipantsList: [],
  bannedParticipantsListStatus: "idle",
  dashboardCount: null,
  dashboardCountStatus: "idle",
  message: null,
};

export const getCamelBanList = createAsyncThunk(
  "dashboard/getCamelBanList",
  async (params: any) => {
    const response = await axiosInstance.get("Dashboard/getCamelBanList", {
      params,
    });
    return response?.data;
  }
);

export const getParticipantBanList = createAsyncThunk(
  "dashboard/getParticipantBanList",
  async (params: any) => {
    const response = await axiosInstance.get(
      "Dashboard/getParticipantBanList",
      {
        params,
      }
    );
    return response?.data;
  }
);

export const getDashBoardFigureDuration = createAsyncThunk(
  "dashboard/getDashBoardFigureDuration",
  async (params: any) => {
    const response = await axiosInstance.get(
      "Dashboard/getDashBoardFigureDuration",
      {
        params,
      }
    );
    return response?.data;
  }
);

export const getDashBoardCount = createAsyncThunk(
  "dashboard/getDashBoardCount",
  async (params: any) => {
    const response = await axiosInstance.get("Dashboard/getDashBoardCount", {
      params,
    });
    return response?.data;
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCamelBanList.pending, (state) => {
        state.bannedCamelsListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelBanList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          const isSearch = action?.meta?.arg?.isSearch;
          state.bannedCamelsListStatus = "succeeded";
          if (action.payload.data) {
            if (isSearch) {
              state.bannedCamelsList = action?.payload?.data?.BanList || [];
            } else {
              state.bannedCamelsList =
                [
                  ...state.bannedCamelsList,
                  ...action?.payload?.data?.BanList,
                ] || [];
            }
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCamelBanList.rejected, (state) => {
        state.bannedCamelsListStatus = "failed";
      })
      .addCase(getParticipantBanList.pending, (state) => {
        state.bannedParticipantsListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getParticipantBanList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          const isSearch = action?.meta?.arg?.isSearch;
          state.bannedParticipantsListStatus = "succeeded";
          if (action.payload.data) {
            if (isSearch) {
              state.bannedParticipantsList =
                action?.payload?.data?.BanList || [];
            } else {
              state.bannedParticipantsList =
                [
                  ...state.bannedParticipantsList,
                  ...action?.payload?.data?.BanList,
                ] || [];
            }
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getParticipantBanList.rejected, (state) => {
        state.bannedParticipantsListStatus = "failed";
      })
      // .addCase(getDashBoardFigureDuration.pending, (state) => {
      //   state.dashboardCountStatus = "loading";
      //   state.message = null;
      // })
      // .addCase(
      //   getDashBoardFigureDuration.fulfilled,
      //   (state, action: PayloadAction<any, any, any>) => {
      //     state.dashboardCountStatus = "succeeded";
      //     state.dashboardCount = action?.payload?.data || null;
      //     state.message = action.payload.message;
      //   }
      // )
      // .addCase(getDashBoardFigureDuration.rejected, (state) => {
      //   state.dashboardCountStatus = "failed";
      // })
      .addCase(getDashBoardCount.pending, (state) => {
        state.dashboardCountStatus = "loading";
        state.message = null;
      })
      .addCase(
        getDashBoardCount.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.dashboardCountStatus = "succeeded";
          state.dashboardCount = action?.payload?.data?.DashBoardCounts || null;
          state.message = action.payload.message;
        }
      )
      .addCase(getDashBoardCount.rejected, (state) => {
        state.dashboardCountStatus = "failed";
      });
  },
});

export default dashboardSlice.reducer;
