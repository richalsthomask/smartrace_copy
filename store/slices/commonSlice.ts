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
  countryList: any[];
  countryListStatus: string;
  participantTypeList: any[];
  participantTypeListStatus: string;
  transferRequestTypes: any[];
  transferRequestTypeStatus: string;
  proofingType: any[];
  proofingTypeStatus: string;
  locationTypeList: any[];
  locationTypeListStatus: string;
  participantStatusList: any[];
  participantStatusListStatus: string;
  raceTrackList: any[];
  raceTrackListStatus: string;
  ageCheckDecisionTypes: any[];
  ageCheckDecisionTypeStatus: string;
  breedCheckDecisionTypes: any[];
  breedCheckDecisionTypeStatus: string;
  decisionModes: any[];
  decisionModeStatus: string;
  eventTypes: any[];
  eventTypesStatus: string;
  eventStatuses: any[];
  eventStatusesStatus: string;
  raceCategoryList: any[];
  raceCategoryListStatus: string;
  raceTimingList: any[];
  raceTimingListStatus: string;
  fineTeamsList: any[];
  fineTeamsListStatus: string;
  fineCategoryList: any[];
  fineCategoryListStatus: string;
  fineReasonList: any[];
  fineReasonListStatus: string;
  finePaymentCategoryList: any[];
  finePaymentCategoryListStatus: string;
  finePaymentTypeList: any[];
  finePaymentTypeListStatus: string;
  camelTransferTypeList: any[];
  camelTransferTypeListStatus: string;
  trainersList: any[];
  trainerListStatus: string;
  ageBreedCheckStatusList: any[];
  ageBreedCheckStatusListStatus: string;
  testResultList: any[];
  testResultListStatus: string;
  localizedStringByCode: string;
  localizedStringByCodeStatus: string;
  message: string | null;
  formModalVisible: boolean;
  formModalTwoVisible: boolean;
  formModalThreeVisible: boolean;
  formModalFourVisible: boolean;
  formModalFiveVisible: boolean;
  formModalSixVisible: boolean;
  formModalSevenVisible: boolean;
  formModalEightVisible: boolean;
  formModalNineVisible: boolean;
  formModalTenVisible: boolean;
  formModalElevenVisible: boolean;
  documentUploadFormVisible: boolean;
  documentViewerVisible: boolean;
  activeTabKey: number;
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
  countryList: [],
  countryListStatus: "idle",
  participantTypeList: [],
  participantTypeListStatus: "idle",
  proofingType: [],
  proofingTypeStatus: "idle",
  locationTypeList: [],
  locationTypeListStatus: "idle",
  participantStatusList: [],
  participantStatusListStatus: "idle",
  transferRequestTypes: [],
  transferRequestTypeStatus: "idle",
  raceTrackList: [],
  raceTrackListStatus: "idle",
  ageCheckDecisionTypes: [],
  ageCheckDecisionTypeStatus: "idle",
  breedCheckDecisionTypes: [],
  breedCheckDecisionTypeStatus: "idle",
  decisionModes: [],
  decisionModeStatus: "idle",
  eventTypes: [],
  eventTypesStatus: "idle",
  eventStatuses: [],
  eventStatusesStatus: "idle",
  raceCategoryList: [],
  raceCategoryListStatus: "idle",
  raceTimingList: [],
  raceTimingListStatus: "idle",
  fineTeamsList: [],
  fineTeamsListStatus: "idle",
  fineCategoryList: [],
  fineCategoryListStatus: "idle",
  fineReasonList: [],
  fineReasonListStatus: "idle",
  finePaymentCategoryList: [],
  finePaymentCategoryListStatus: "idle",
  finePaymentTypeList: [],
  finePaymentTypeListStatus: "idle",
  camelTransferTypeList: [],
  camelTransferTypeListStatus: "idle",
  trainersList: [],
  trainerListStatus: "idle",
  ageBreedCheckStatusList: [],
  ageBreedCheckStatusListStatus: "idle",
  testResultList: [],
  testResultListStatus: "idle",
  localizedStringByCode: "",
  localizedStringByCodeStatus: "idle",
  message: null,
  formModalVisible: false,
  formModalTwoVisible: false,
  formModalThreeVisible: false,
  formModalFourVisible: false,
  formModalFiveVisible: false,
  formModalSixVisible: false,
  formModalSevenVisible: false,
  formModalEightVisible: false,
  formModalNineVisible: false,
  formModalTenVisible: false,
  formModalElevenVisible: false,
  documentUploadFormVisible: false,
  documentViewerVisible: false,
  activeTabKey: 1,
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

export const getTrainerSearchList = createAsyncThunk(
  "common/getTrainerSearchList",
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

export const getCountryList = createAsyncThunk(
  "common/getCountryList",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getCountryList", {
      params,
    });
    return response?.data;
  }
);

export const getParticipantType = createAsyncThunk(
  "common/getParticipantType",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getParticipantType", {
      params,
    });
    return response?.data;
  }
);

export const getLocaionType = createAsyncThunk(
  "common/getLocaionType",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getLocaionType", {
      params,
    });
    return response?.data;
  }
);

export const getParticipantStatus = createAsyncThunk(
  "common/getParticipantStatus",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getParticipantStatus", {
      params,
    });
    return response?.data;
  }
);

export const getRaceTrackList = createAsyncThunk(
  "common/getRaceTrackList",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getRaceTrackList", {
      params,
    });
    return response?.data;
  }
);

export const getProofingType = createAsyncThunk(
  "common/getProofingType",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getProofingType", {
      params,
    });
    return response?.data;
  }
);

export const getTransferRequestType = createAsyncThunk(
  "common/getTransferRequestType",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getTransferRequestType", {
      params,
    });
    return response?.data;
  }
);

export const getAgeCheckDecisionType = createAsyncThunk(
  "common/getAgeCheckDecisionType",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getAgeCheckDecisionType", {
      params,
    });
    return response?.data;
  }
);

export const getBreedCheckDecisionType = createAsyncThunk(
  "common/getBreedCheckDecisionType",
  async (params: any) => {
    const response = await axiosInstance.get(
      "Common/getBreedCheckDecisionType",
      {
        params,
      }
    );
    return response?.data;
  }
);

export const getDecisionMode = createAsyncThunk(
  "common/getDecisionMode",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getDecisionMode", {
      params,
    });
    return response?.data;
  }
);

export const getEventType = createAsyncThunk(
  "common/getEventType",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getEventType", {
      params,
    });
    return response?.data;
  }
);

export const getEventStatus = createAsyncThunk(
  "common/getEventStatus",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getEventStatus", {
      params,
    });
    return response?.data;
  }
);

export const getRaceCategory = createAsyncThunk(
  "common/getRaceCategory",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getRaceCategory", {
      params,
    });
    return response?.data;
  }
);

export const getRaceTiming = createAsyncThunk(
  "common/getRaceTiming",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getRaceTiming", {
      params,
    });
    return response?.data;
  }
);

export const getFineTeams = createAsyncThunk(
  "common/getFineTeams",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getFineTeams", {
      params,
    });
    return response?.data;
  }
);

export const getFineCategory = createAsyncThunk(
  "common/getFineCategory",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getFineCategory", {
      params,
    });
    return response?.data;
  }
);

export const getFineReason = createAsyncThunk(
  "common/getFineReason",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getFineReason", {
      params,
    });
    return response?.data;
  }
);

export const getFinePaymentCategory = createAsyncThunk(
  "common/getFinePaymentCategory",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getFinePaymentCategory", {
      params,
    });
    return response?.data;
  }
);

export const getFinePaymentType = createAsyncThunk(
  "common/getFinePaymentType",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getFinePaymentType", {
      params,
    });
    return response?.data;
  }
);

export const getCamelTransferType = createAsyncThunk(
  "common/getCamelTransferType",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getCamelTransferType", {
      params,
    });
    return response?.data;
  }
);

export const getAgeBreedCheckStatus = createAsyncThunk(
  "common/getAgeBreedCheckStatus",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getAgeBreedCheckStatus", {
      params,
    });
    return response?.data;
  }
);

export const getTestResult = createAsyncThunk(
  "common/getTestResult",
  async (params: any) => {
    const response = await axiosInstance.get("Common/getTestResult", {
      params,
    });
    return response?.data;
  }
);

export const getLocalizedStringByCode = createAsyncThunk(
  "common/getLocalizedStringByCode",
  async (params: any) => {
    const response = await axiosInstance.get(
      "Common/getLocalizedStringByCode",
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
  reducers: {
    formModalToggler: (state, action) => {
      state.formModalVisible = action.payload;
    },
    formModalTwoToggler: (state, action) => {
      state.formModalTwoVisible = action.payload;
    },
    formModalThreeToggler: (state, action) => {
      state.formModalThreeVisible = action.payload;
    },
    formModalFourToggler: (state, action) => {
      state.formModalFourVisible = action.payload;
    },
    formModalFiveToggler: (state, action) => {
      state.formModalFiveVisible = action.payload;
    },
    formModalSixToggler: (state, action) => {
      state.formModalSixVisible = action.payload;
    },
    formModalSevenToggler: (state, action) => {
      state.formModalSevenVisible = action.payload;
    },
    formModalEightToggler: (state, action) => {
      state.formModalEightVisible = action.payload;
    },
    formModalNineToggler: (state, action) => {
      state.formModalNineVisible = action.payload;
    },
    formModalTenToggler: (state, action) => {
      state.formModalTenVisible = action.payload;
    },
    formModalElevenToggler: (state, action) => {
      state.formModalElevenVisible = action.payload;
    },
    tabSwitcher: (state, action) => {
      state.activeTabKey = action.payload;
    },
    documentUploadFormToggler: (state, action) => {
      state.documentUploadFormVisible = action.payload;
    },
    documentViewerToggler: (state, action) => {
      state.documentViewerVisible = action.payload;
    },
    setFilteredCamelsList: (state, action) => {
      state.camelsList = action.payload;
    },
    setFilteredParticipantsList: (state, action) => {
      state.participantsList = action.payload;
    },
    resetCamelSearchList: (state, action) => {
      state.camelsList = [];
    },
    resetParticipantSearchList: (state, action) => {
      state.participantsList = [];
    },
    resetTrainerSearchList: (state, action) => {
      state.trainersList = [];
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
      .addCase(getTrainerSearchList.pending, (state) => {
        state.trainerListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTrainerSearchList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          const isSearch = action?.meta?.arg?.isSearch;
          state.trainerListStatus = "succeeded";
          if (action.payload.data) {
            if (isSearch) {
              state.trainersList = action?.payload?.data?.Participants || [];
            } else {
              state.trainersList =
                [
                  ...state.trainersList,
                  ...action?.payload?.data?.Participants,
                ] || [];
            }
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getTrainerSearchList.rejected, (state) => {
        state.trainerListStatus = "failed";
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
      })
      .addCase(getCountryList.pending, (state) => {
        state.countryListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCountryList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.countryListStatus = "succeeded";
          if (action.payload.data) {
            state.countryList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCountryList.rejected, (state) => {
        state.countryListStatus = "failed";
      })
      .addCase(getParticipantType.pending, (state) => {
        state.participantTypeListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getParticipantType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.participantTypeListStatus = "succeeded";
          if (action.payload.data) {
            state.participantTypeList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getParticipantType.rejected, (state) => {
        state.participantTypeListStatus = "failed";
      })
      .addCase(getLocaionType.pending, (state) => {
        state.locationTypeListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getLocaionType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.locationTypeListStatus = "succeeded";
          if (action.payload.data) {
            state.locationTypeList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getLocaionType.rejected, (state) => {
        state.locationTypeListStatus = "failed";
      })
      .addCase(getParticipantStatus.pending, (state) => {
        state.participantStatusListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getParticipantStatus.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.participantStatusListStatus = "succeeded";
          if (action.payload.data) {
            state.participantStatusList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getParticipantStatus.rejected, (state) => {
        state.participantStatusListStatus = "failed";
      })
      .addCase(getRaceTrackList.pending, (state) => {
        state.raceTrackListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRaceTrackList.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.raceTrackListStatus = "succeeded";
          if (action.payload.data) {
            state.raceTrackList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRaceTrackList.rejected, (state) => {
        state.raceTrackListStatus = "failed";
      })
      .addCase(getProofingType.pending, (state) => {
        state.proofingTypeStatus = "loading";
        state.message = null;
      })
      .addCase(
        getProofingType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.proofingTypeStatus = "succeeded";
          if (action.payload.data) {
            state.proofingType = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getProofingType.rejected, (state) => {
        state.proofingTypeStatus = "failed";
      })
      .addCase(getTransferRequestType.pending, (state) => {
        state.transferRequestTypeStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTransferRequestType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.transferRequestTypeStatus = "succeeded";
          if (action.payload.data) {
            state.transferRequestTypes = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getTransferRequestType.rejected, (state) => {
        state.transferRequestTypeStatus = "failed";
      })
      .addCase(getAgeCheckDecisionType.pending, (state) => {
        state.ageCheckDecisionTypeStatus = "loading";
        state.message = null;
      })
      .addCase(
        getAgeCheckDecisionType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.ageCheckDecisionTypeStatus = "succeeded";
          if (action.payload.data) {
            state.ageCheckDecisionTypes = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getAgeCheckDecisionType.rejected, (state) => {
        state.ageCheckDecisionTypeStatus = "failed";
      })
      .addCase(getBreedCheckDecisionType.pending, (state) => {
        state.breedCheckDecisionTypeStatus = "loading";
        state.message = null;
      })
      .addCase(
        getBreedCheckDecisionType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.breedCheckDecisionTypeStatus = "succeeded";
          if (action.payload.data) {
            state.breedCheckDecisionTypes = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getBreedCheckDecisionType.rejected, (state) => {
        state.breedCheckDecisionTypeStatus = "failed";
      })
      .addCase(getDecisionMode.pending, (state) => {
        state.decisionModeStatus = "loading";
        state.message = null;
      })
      .addCase(
        getDecisionMode.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.decisionModeStatus = "succeeded";
          if (action.payload.data) {
            state.decisionModes = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getDecisionMode.rejected, (state) => {
        state.decisionModeStatus = "failed";
      })
      .addCase(getEventType.pending, (state) => {
        state.eventTypesStatus = "loading";
        state.message = null;
      })
      .addCase(
        getEventType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.eventTypesStatus = "succeeded";
          if (action.payload.data) {
            state.eventTypes = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getEventType.rejected, (state) => {
        state.eventTypesStatus = "failed";
      })
      .addCase(getEventStatus.pending, (state) => {
        state.eventStatusesStatus = "loading";
        state.message = null;
      })
      .addCase(
        getEventStatus.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.eventStatusesStatus = "succeeded";
          if (action.payload.data) {
            state.eventStatuses = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getEventStatus.rejected, (state) => {
        state.eventStatusesStatus = "failed";
      })
      .addCase(getRaceCategory.pending, (state) => {
        state.raceCategoryListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRaceCategory.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.raceCategoryListStatus = "succeeded";
          if (action.payload.data) {
            state.raceCategoryList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRaceCategory.rejected, (state) => {
        state.raceCategoryListStatus = "failed";
      })
      .addCase(getRaceTiming.pending, (state) => {
        state.raceTimingListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getRaceTiming.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.raceTimingListStatus = "succeeded";
          if (action.payload.data) {
            state.raceTimingList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getRaceTiming.rejected, (state) => {
        state.raceTimingListStatus = "failed";
      })
      .addCase(getFineTeams.pending, (state) => {
        state.fineTeamsListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getFineTeams.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.fineTeamsListStatus = "succeeded";
          if (action.payload.data) {
            state.fineTeamsList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getFineTeams.rejected, (state) => {
        state.fineTeamsListStatus = "failed";
      })
      .addCase(getFineCategory.pending, (state) => {
        state.fineCategoryListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getFineCategory.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.fineCategoryListStatus = "succeeded";
          if (action.payload.data) {
            state.fineCategoryList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getFineCategory.rejected, (state) => {
        state.fineCategoryListStatus = "failed";
      })
      .addCase(getFineReason.pending, (state) => {
        state.fineReasonListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getFineReason.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.fineReasonListStatus = "succeeded";
          if (action.payload.data) {
            state.fineReasonList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getFineReason.rejected, (state) => {
        state.fineReasonListStatus = "failed";
      })
      .addCase(getFinePaymentCategory.pending, (state) => {
        state.finePaymentCategoryListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getFinePaymentCategory.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.finePaymentCategoryListStatus = "succeeded";
          if (action.payload.data) {
            state.finePaymentCategoryList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getFinePaymentCategory.rejected, (state) => {
        state.finePaymentCategoryListStatus = "failed";
      })
      .addCase(getFinePaymentType.pending, (state) => {
        state.finePaymentTypeListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getFinePaymentType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.finePaymentTypeListStatus = "succeeded";
          if (action.payload.data) {
            state.finePaymentTypeList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getFinePaymentType.rejected, (state) => {
        state.finePaymentTypeListStatus = "failed";
      })
      .addCase(getCamelTransferType.pending, (state) => {
        state.camelTransferTypeListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getCamelTransferType.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.camelTransferTypeListStatus = "succeeded";
          if (action.payload.data) {
            state.camelTransferTypeList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getCamelTransferType.rejected, (state) => {
        state.camelTransferTypeListStatus = "failed";
      })
      .addCase(getAgeBreedCheckStatus.pending, (state) => {
        state.ageBreedCheckStatusListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getAgeBreedCheckStatus.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.ageBreedCheckStatusListStatus = "succeeded";
          if (action.payload.data) {
            state.ageBreedCheckStatusList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getAgeBreedCheckStatus.rejected, (state) => {
        state.ageBreedCheckStatusListStatus = "failed";
      })
      .addCase(getTestResult.pending, (state) => {
        state.testResultListStatus = "loading";
        state.message = null;
      })
      .addCase(
        getTestResult.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.testResultListStatus = "succeeded";
          if (action.payload.data) {
            state.testResultList = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getTestResult.rejected, (state) => {
        state.testResultListStatus = "failed";
      })
      .addCase(getLocalizedStringByCode.pending, (state) => {
        state.localizedStringByCodeStatus = "loading";
        state.message = null;
      })
      .addCase(
        getLocalizedStringByCode.fulfilled,
        (state, action: PayloadAction<any, any, any>) => {
          state.localizedStringByCodeStatus = "succeeded";
          if (action.payload.data) {
            state.localizedStringByCode = action.payload.data;
          }
          state.message = action.payload.message;
        }
      )
      .addCase(getLocalizedStringByCode.rejected, (state) => {
        state.localizedStringByCodeStatus = "failed";
      });
  },
});

export default commonSlice.reducer;
export const {
  formModalToggler,
  formModalTwoToggler,
  formModalThreeToggler,
  formModalFourToggler,
  formModalFiveToggler,
  formModalSixToggler,
  formModalSevenToggler,
  formModalEightToggler,
  formModalNineToggler,
  formModalTenToggler,
  formModalElevenToggler,
  tabSwitcher,
  documentUploadFormToggler,
  documentViewerToggler,
  setFilteredCamelsList,
  setFilteredParticipantsList,
  resetCamelSearchList,
  resetParticipantSearchList,
  resetTrainerSearchList,
} = commonSlice.actions;
