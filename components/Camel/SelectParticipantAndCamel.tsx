import _, { debounce } from "lodash";
import Inputs from "../Inputs";
import { Formik } from "formik";
import Buttons from "../Buttons";
import FormField from "../FormField";
import styled from "styled-components";
import React, { Fragment, useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { ENDINDEX } from "../../lib/constants";
import { useDispatch, useSelector } from "react-redux";
import { Col, Form, Row, Select as SelectOption, Table, message } from "antd";
import { getCamels, setFilters } from "../../store/slices/camelSlice";
import {
  getCamelSearchList,
  getParticipantSearchList,
  getTrainerSearchList,
  resetCamelSearchList,
  resetParticipantSearchList,
  resetTrainerSearchList,
} from "../../store/slices/commonSlice";
import {
  getSelfTrainList,
  setFilters as setSelfTrainFilters,
} from "../../store/slices/selfTrainingSlice";
import {
  getQualifiedCamelList,
  setFilters as setQualificationFilters,
} from "../../store/slices/qualificationSlice";
import {
  getBannedCamels,
  setFilters as setBannedCamelFilters,
} from "../../store/slices/bannedCamelSlice";
import {
  getLocalCamels,
  setFilters as setLocalCamelFilters,
} from "../../store/slices/localCamelSlice";
import {
  getAgeBreedCheckCamels,
  setFilters as setAgeBreedCheckFilters,
} from "../../store/slices/ageBreedCheckSlice";
import dayjs from "dayjs";
import Image from "next/image";
import { toast } from "react-toastify";

function SelectParticipantAndCamel({ type }: { type: string }) {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  const {
    camelsList,
    camelListStatus,
    participantsList,
    participantListStatus,
    trainersList,
    trainerListStatus,
    ageBreedCheckStatusListStatus,
    ageBreedCheckStatusList,
  } = useSelector((state: any) => state.common);
  const { filters: ageBreedCheckFilters } = useSelector(
    (state: any) => state.ageBreedCheck
  );

  const handleCamelPopupScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getCamelSearchList({
          searchText: searchText,
          beginIndex: camelsList?.length, // Update with appropriate values
          endIndex: camelsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleCamelSearch = async (value: string) => {
    debouncedCamelSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedCamelSearch = useCallback(
    debounce((value) => {
      dispatch(
        getCamelSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleCamelSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getCamelSearchList({
        searchText: "",
        beginIndex: 0,
        endIndex: ENDINDEX,
      }) as any // Add type assertion if needed
    );
  };

  const handleParticipantPopupScroll = async (
    e: React.UIEvent<HTMLDivElement>
  ) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      await dispatch(
        getParticipantSearchList({
          searchText: searchText,
          beginIndex: participantsList?.length, // Update with appropriate values
          endIndex: participantsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleParticipantSearch = async (value: string) => {
    debouncedParticipantSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedParticipantSearch = useCallback(
    debounce((value) => {
      dispatch(
        getParticipantSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleParticipantSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getParticipantSearchList({
        searchText: "",
        beginIndex: 0,
        endIndex: ENDINDEX,
      }) as any // Add type assertion if needed
    );
  };

  const handleTrainerPopupScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getTrainerSearchList({
          searchText: searchText || "",
          beginIndex: participantsList?.length, // Update with appropriate values
          endIndex: participantsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleTrainerSearch = async (value: string) => {
    debouncedTrainerSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedTrainerSearch = useCallback(
    debounce((value) => {
      dispatch(
        getTrainerSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleTrainerSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getTrainerSearchList({
        searchText: "",
        beginIndex: 0,
        endIndex: ENDINDEX,
      }) as any // Add type assertion if needed
    );
  };

  return (
    <Wrapper>
      <Formik
        initialValues={{
          participantId: !_.isEmpty(ageBreedCheckFilters)
            ? ageBreedCheckFilters?.participantId !== ""
              ? ageBreedCheckFilters?.participantId
              : null
            : null,
          microchipNumber: !_.isEmpty(ageBreedCheckFilters)
            ? ageBreedCheckFilters?.microchipNumber !== ""
              ? ageBreedCheckFilters?.microchipNumber
              : null
            : null,
          applicationNumber: !_.isEmpty(ageBreedCheckFilters)
            ? ageBreedCheckFilters?.applicationNumber !== ""
              ? ageBreedCheckFilters?.applicationNumber
              : ""
            : "",
          trainerId: !_.isEmpty(ageBreedCheckFilters)
            ? ageBreedCheckFilters?.trainerId !== ""
              ? ageBreedCheckFilters?.trainerId
              : null
            : null,
          status: !_.isEmpty(ageBreedCheckFilters)
            ? ageBreedCheckFilters?.status !== ""
              ? ageBreedCheckFilters?.status
              : null
            : null,
          createdDateFrom: null,
          createdDateTo: null,
        }}
        enableReinitialize
        onSubmit={(data) => {
          if (
            !data.participantId &&
            !data.microchipNumber &&
            !data.applicationNumber &&
            !data.trainerId &&
            !data.status &&
            !data.createdDateFrom &&
            !data.createdDateTo
          ) {
            toast.error(t("common:validation_at_least_one_input_required"), {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            });
            return;
          }
          const payload = {
            participantId: data?.participantId || "",
            microchipNumber: data?.microchipNumber || "",
            trainerId: data?.trainerId || "",
            beginIndex: "",
            endIndex: "",
          };
          if (type === "camels") {
            dispatch(getCamels(payload) as any);
            dispatch(
              setFilters({
                participantId: data?.participantId || "",
                microchipNumber: data?.microchipNumber || "",
                trainerId: data?.trainerId || "",
              })
            );
          } else if (type === "selfTrains") {
            const payload = {
              participantId: data?.participantId || "",
              microchipNumber: data?.microchipNumber || "",
              beginIndex: "",
              endIndex: "",
            };
            dispatch(getSelfTrainList(payload) as any);
            dispatch(
              setSelfTrainFilters({
                participantId: data?.participantId || "",
                microchipNumber: data?.microchipNumber || "",
              })
            );
          } else if (type === "qualification") {
            const payload = {
              participantId: data?.participantId || "",
              microchipNumber: data?.microchipNumber || "",
              beginIndex: 0,
              endIndex: 9,
            };
            dispatch(getQualifiedCamelList(payload) as any);
            dispatch(
              setQualificationFilters({
                participantId: data?.participantId || "",
                microchipNumber: data?.microchipNumber || "",
              })
            );
          } else if (type === "bannedcamel") {
            const payload = {
              participantId: data?.participantId || "",
              microchipNumber: data?.microchipNumber || "",
              createdDateFrom: data?.createdDateFrom
                ? dayjs(data?.createdDateFrom).format("YYYY-MM-DD")
                : "",
              createdDateTo: data?.createdDateTo
                ? dayjs(data?.createdDateTo).format("YYYY-MM-DD")
                : "",
              beginIndex: "",
              endIndex: "",
            };
            dispatch(getBannedCamels(payload) as any);
            dispatch(
              setBannedCamelFilters({
                participantId: data?.participantId || "",
                microchipNumber: data?.microchipNumber || "",
                createdDateFrom: data?.createdDateFrom
                  ? dayjs(data?.createdDateFrom).format("YYYY-MM-DD")
                  : "",
                createdDateTo: data?.createdDateTo
                  ? dayjs(data?.createdDateTo).format("YYYY-MM-DD")
                  : "",
              })
            );
          } else if (type === "localcamel") {
            const payload = {
              participantId: data?.participantId || "",
              microchipNumber: data?.microchipNumber || "",
              beginIndex: "",
              endIndex: "",
            };
            dispatch(getLocalCamels(payload) as any);
            dispatch(
              setLocalCamelFilters({
                participantId: data?.participantId || "",
                microchipNumber: data?.microchipNumber || "",
              })
            );
          } else if (type === "ageCkeck") {
            const payload = {
              participantId: data?.participantId || "",
              microchipNumber: data?.microchipNumber || "",
              applicationNumber: data?.applicationNumber || "",
              status: data?.status || "",
              beginIndex: "",
              endIndex: "",
              checkType: 1,
            };
            dispatch(
              setAgeBreedCheckFilters({
                participantId: data?.participantId || "",
                microchipNumber: data?.microchipNumber || "",
                status: data?.status || "",
                checkType: 1,
                applicationNumber: data?.applicationNumber || "",
              })
            );
            dispatch(getAgeBreedCheckCamels(payload) as any);
          } else if (type === "breedCkeck") {
            const payload = {
              participantId: data?.participantId || "",
              microchipNumber: data?.microchipNumber || "",
              applicationNumber: data?.applicationNumber || "",
              status: data?.status || "",
              beginIndex: "",
              endIndex: "",
              checkType: 2,
            };
            dispatch(
              setAgeBreedCheckFilters({
                participantId: data?.participantId || "",
                microchipNumber: data?.microchipNumber || "",
                applicationNumber: data?.applicationNumber || "",
                checkType: 2,
                status: data?.status || "",
              })
            );
            dispatch(getAgeBreedCheckCamels(payload) as any);
          }
        }}
      >
        {({ submitForm, resetForm, setFieldValue, values }) => (
          <Form layout="vertical">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
                <FormField
                  showSearch
                  isSearchable
                  allowClear
                  onSelect={submitForm}
                  onClear={() => dispatch(resetParticipantSearchList({}))}
                  name="participantId"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  onSearch={handleParticipantSearch}
                  onPopupScroll={handleParticipantPopupScroll}
                  onSearchClick={handleParticipantSearchClick}
                  loading={participantListStatus === "loading"}
                  label={t(
                    "common:select_participant_and_camel_label_participant"
                  )}
                  placeholder={t(
                    "common:select_participant_and_camel_placeholder_participant"
                  )}
                >
                  {participantsList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`participant-list-item-${
                        item?.ParticipantId + "-" + index
                      }`}
                      value={item?.ParticipantId}
                    >
                      {item?.CountryOfRegistrationCode +
                        " - " +
                        item?.ParticipantNumber +
                        " - " +
                        item?.ParticipantName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
                <FormField
                  showSearch
                  isSearchable
                  allowClear
                  onSelect={submitForm}
                  onClear={() => dispatch(resetCamelSearchList({}))}
                  name="microchipNumber"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  onSearch={handleCamelSearch}
                  onPopupScroll={handleCamelPopupScroll}
                  onSearchClick={handleCamelSearchClick}
                  loading={camelListStatus === "loading"}
                  label={t("common:select_participant_and_camel_label_camel")}
                  placeholder={t(
                    "common:select_participant_and_camel_placeholder_camel"
                  )}
                >
                  {camelsList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`camel-list-item-${
                        item?.CamelId +
                        "-" +
                        item?.MicrochipNumber +
                        "-" +
                        index
                      }`}
                      value={item?.MicrochipNumber}
                    >
                      {item?.MicrochipNumber + " - " + item?.CamelName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              {type === "camels" ? (
                <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
                  <FormField
                    showSearch
                    isSearchable
                    allowClear
                    onSelect={submitForm}
                    onClear={() => dispatch(resetTrainerSearchList({}))}
                    name="trainerId"
                    validateStatus={false}
                    submitButton={undefined}
                    component={Inputs.Select}
                    optionFilterProp="children"
                    onSearch={handleTrainerSearch}
                    onPopupScroll={handleTrainerPopupScroll}
                    onSearchClick={handleTrainerSearchClick}
                    loading={trainerListStatus === "loading"}
                    label={t(
                      "common:select_participant_and_camel_label_trainer"
                    )}
                    placeholder={t(
                      "common:select_participant_and_camel_placeholder_trainer"
                    )}
                  >
                    {trainersList?.map((item: any, index: any) => (
                      <SelectOption.Option
                        key={`participant-list-item-${
                          item?.ParticipantId + "-" + index
                        }`}
                        value={item?.ParticipantId}
                      >
                        {item?.CountryOfRegistrationCode +
                          " - " +
                          item?.ParticipantNumber +
                          " - " +
                          item?.ParticipantName}
                      </SelectOption.Option>
                    ))}
                  </FormField>
                </Col>
              ) : null}
              {type === "ageCkeck" || type === "breedCkeck" ? (
                <Fragment>
                  <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
                    <FormField
                      component={Inputs.Input}
                      name="applicationNumber"
                      label={t(
                        "common:select_participant_and_camel_label_applicationNumber"
                      )}
                      placeholder={t(
                        "common:select_participant_and_camel_placeholder_applicationNumber"
                      )}
                      children={undefined}
                      validateStatus={false}
                      submitButton={undefined}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
                    <FormField
                      showSearch
                      name="status"
                      validateStatus={false}
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      allowClear
                      onSelect={submitForm}
                      loading={ageBreedCheckStatusListStatus === "loading"}
                      label={t("form:age_check_label_Status")}
                      placeholder={t("form:age_check_placeholder_Status")}
                    >
                      {ageBreedCheckStatusList?.map((item: any, index: any) => (
                        <SelectOption.Option
                          key={`age-breed-check-status-list-item-${
                            item?.id + "-" + item?.name + index
                          }`}
                          value={item?.id}
                        >
                          {item?.name}
                        </SelectOption.Option>
                      ))}
                    </FormField>
                  </Col>
                </Fragment>
              ) : null}
              {type === "bannedcamel" ? (
                <Fragment>
                  <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
                    <FormField
                      format="DD/MM/YYYY"
                      name="createdDateFrom"
                      component={Inputs.Datepicker}
                      validateStatus={false}
                      label={t(
                        "form:trophy_qualification__label_createdDateFrom"
                      )}
                      placeholder={t(
                        "form:trophy_qualification__placeholder_createdDateFrom"
                      )}
                      children={undefined}
                      submitButton={undefined}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
                    <FormField
                      format="DD/MM/YYYY"
                      name="createdDateTo"
                      component={Inputs.Datepicker}
                      validateStatus={false}
                      label={t(
                        "form:trophy_qualification__label_createdDateTo"
                      )}
                      placeholder={t(
                        "form:trophy_qualification__placeholder_createdDateTo"
                      )}
                      children={undefined}
                      submitButton={undefined}
                    />
                  </Col>
                </Fragment>
              ) : null}
              <Col
                xs={24}
                sm={24}
                md={12}
                lg={8}
                xl={4}
                xxl={4}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  marginTop: "5px",
                }}
              >
                <Buttons.Button onClick={submitForm}>
                  {t("common:button_text_search")}
                </Buttons.Button>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
    </Wrapper>
  );
}

export default SelectParticipantAndCamel;

const Wrapper = styled.div`
  margin-bottom: 24px;
`;

const ItemWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Label = styled.span`
  color: ${(props) => props.theme.colors.BLACK};
  white-space: nowrap;
`;
