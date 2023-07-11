import axiosInstance from "../../apis";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
export interface CommonState {
  camelsList: any[];
  participantsList: any[];
  camelAgeList: any[];
  camelAgeListStatus: string;
  camelCategoryList: any[];
  camelCategoryListStatus: string;
  camelGenderList: any[];
  camelGenderListStatus: string;
  camelStatusList: any[];
  camelStatusListStatus: string;
  camelListStatus: string;
  participantListStatus: string;
  banTransactionReasonList: any[];
  banTransactionReasonListStatus: string;
  message: string | null;
  formModalVisible: boolean;
  formModalTwoVisible: boolean;
}

const initialState: CommonState = {
  camelsList: [],
  camelListStatus: "idle",
  camelAgeList: [],
  camelAgeListStatus: "idle",
  participantsList: [],
  participantListStatus: "idle",
  camelCategoryList: [],
  camelCategoryListStatus: "idle",
  camelGenderList: [],
  camelGenderListStatus: "idle",
  camelStatusList: [],
  camelStatusListStatus: "idle",
  banTransactionReasonList: [],
  banTransactionReasonListStatus: "idle",
  message: null,
  formModalVisible: false,
  formModalTwoVisible: false,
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

export const getCamelAgeList = createAsyncThunk(
  "common/getCamelAgeList",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getCamelAgeList", {
      params,
    });
    return response?.data;
  }
);

export const getCamelCategory = createAsyncThunk(
  "common/getCamelCategory",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getCamelCategory", {
      params,
    });
    return response?.data;
  }
);

export const getCamelGender = createAsyncThunk(
  "common/getCamelGender",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getCamelGender", {
      params,
    });
    return response?.data;
  }
);

export const getCamelStatus = createAsyncThunk(
  "common/getCamelStatus",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getCamelStatus", {
      params,
    });
    return response?.data;
  }
);

export const getBanTransactionReason = createAsyncThunk(
  "common/getBanTransactionReason",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getBanTransactionReason", {
      params,
    });
    return response?.data;
  }
);

const commonSlice = createSlice({
  name: "common",
  initialState,
  reducers: {
    formModalToggler: (state, action) => {
      state.formModalVisible = action.payload;
    },
    formModalTwoToggler: (state, action) => {
      console.log("action", action);
      state.formModalTwoVisible = action.payload;
    },
  },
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
      })
      .addCase(getCamelAgeList.pending, (state) => {
        state.camelAgeListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelAgeList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.camelAgeListStatus = "succeeded";
          if (action.payload.data) {
            state.camelAgeList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCamelAgeList.rejected, (state) => {
        state.camelAgeListStatus = "failed";
      })
      .addCase(getCamelCategory.pending, (state) => {
        state.camelCategoryListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelCategory.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.camelCategoryListStatus = "succeeded";
          if (action.payload.data) {
            state.camelCategoryList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCamelCategory.rejected, (state) => {
        state.camelCategoryListStatus = "failed";
      })
      .addCase(getCamelGender.pending, (state) => {
        state.camelGenderListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelGender.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.camelGenderListStatus = "succeeded";
          if (action.payload.data) {
            state.camelGenderList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCamelGender.rejected, (state) => {
        state.camelGenderListStatus = "failed";
      })
      .addCase(getCamelStatus.pending, (state) => {
        state.camelStatusListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelStatus.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.camelStatusListStatus = "succeeded";
          if (action.payload.data) {
            state.camelStatusList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCamelStatus.rejected, (state) => {
        state.camelStatusListStatus = "failed";
      })
      .addCase(getBanTransactionReason.pending, (state) => {
        state.banTransactionReasonListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getBanTransactionReason.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.banTransactionReasonListStatus = "succeeded";
          if (action.payload.data) {
            state.banTransactionReasonList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getBanTransactionReason.rejected, (state) => {
        state.banTransactionReasonListStatus = "failed";
      });
  },
});

export default commonSlice.reducer;
export const { formModalToggler, formModalTwoToggler } = commonSlice.actions;
