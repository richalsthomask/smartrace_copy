import { useRouter } from "next/router";
import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  getEventsListForRace,
  getRaceListByEvent,
  getRoundListByRace,
} from "../../../store/slices/eventsSlice";
import { Formik } from "formik";
import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import {
  getCamelSearchList,
  getParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import dayjs from "dayjs";
import {
  getPreTestResultList,
  resetPreTestResults,
  setFilters,
} from "../../../store/slices/preTestResultSlice";
import _, { debounce } from "lodash";

function FilterForm() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  useEffect(() => {
    dispatch(getEventsListForRace({}) as any);
  }, [dispatch]);

  const { filters } = useSelector((state: any) => state.preTestResult);
  const {
    camelsList,
    camelListStatus,
    participantsList,
    participantListStatus,
  } = useSelector((state: any) => state.common);

  const {
    eventListForRace,
    eventListForRaceStatus,
    raceListByEvent,
    raceListByEventStatus,
    roundListByRace,
    roundListByRaceStatus,
  } = useSelector((state: any) => state.events);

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

    if (isEndOfList) {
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

  return (
    <Formik
      initialValues={{
        eventId:
          !_.isEmpty(filters) && filters?.eventId ? filters?.eventId : null,
        raceId: !_.isEmpty(filters) && filters?.raceId ? filters?.raceId : null,
        roundId:
          !_.isEmpty(filters) && filters?.roundId ? filters?.roundId : null,
        participantId:
          !_.isEmpty(filters) && filters?.participantId
            ? filters?.participantId
            : null,
        microchipNumber:
          !_.isEmpty(filters) && filters?.microchipNumber
            ? filters?.microchipNumber
            : null,
        sampleSerialNumber:
          !_.isEmpty(filters) && filters?.sampleSerialNumber
            ? filters?.sampleSerialNumber
            : "",
        testingDateFrom:
          !_.isEmpty(filters) && filters?.testingDateFrom
            ? dayjs(filters?.testingDateFrom)
            : null,
        testingDateTo:
          !_.isEmpty(filters) && filters?.testingDateTo
            ? dayjs(filters?.testingDateTo)
            : null,
      }}
      enableReinitialize
      onSubmit={(data) => {
        const payload = {
          eventId: data?.eventId || "",
          participantId: data?.participantId || "",
          microchipNumber: data?.microchipNumber || "",
          sampleSerialNumber: data?.sampleSerialNumber || "",
          raceId: data?.raceId || "",
          roundId: data?.roundId || "",
          testingDateFrom: data?.testingDateFrom
            ? dayjs(data?.testingDateFrom).format("YYYY-MM-DD")
            : "",
          testingDateTo: data?.testingDateTo
            ? dayjs(data?.testingDateTo).format("YYYY-MM-DD")
            : "",
        };
        dispatch(setFilters(payload));
        dispatch(
          getPreTestResultList({
            ...payload,
            beginIndex: "",
            endIndex: "",
          }) as any
        );
      }}
    >
      {({ submitForm, resetForm, setFieldValue, values }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                name="sampleSerialNumber"
                component={Inputs.Input}
                label={t("form:lab_result_filter_label_sampleSerialNumber")}
                placeholder={t(
                  "form:lab_result_filter_placeholder_sampleSerialNumber"
                )}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                showSearch
                isSearchable
                allowClear
                name="participantId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                // onSearchClick={handleParticipantSearchClick}
                loading={participantListStatus === "loading"}
                label={t("form:registration_summary_filter_label_participant")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_participant"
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
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                showSearch
                isSearchable
                allowClear
                name="microchipNumber"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleCamelSearch}
                onPopupScroll={handleCamelPopupScroll}
                // onSearchClick={handleCamelSearchClick}
                loading={camelListStatus === "loading"}
                label={t("form:registration_summary_filter_label_microchip")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_microchip"
                )}
              >
                {camelsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-list-item-${
                      item?.CamelId + "-" + item?.MicrochipNumber + "-" + index
                    }`}
                    value={item?.MicrochipNumber}
                  >
                    {item?.MicrochipNumber + " - " + item?.CamelName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                format="DD/MM/YYYY"
                name="testingDateFrom"
                component={Inputs.Datepicker}
                validateStatus={false}
                label={t("form:lab_result_filter_label_testingDateFrom")}
                placeholder={t(
                  "form:lab_result_filter_placeholder_testingDateFrom"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                format="DD/MM/YYYY"
                name="testingDateTo"
                component={Inputs.Datepicker}
                validateStatus={false}
                label={t("form:lab_result_filter_label_testingDateTo")}
                placeholder={t(
                  "form:lab_result_filter_placeholder_testingDateTo"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
          </Row>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                showSearch
                name="eventId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={eventListForRaceStatus === "loading"}
                label={t("form:registration_summary_filter_label_EventId")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_EventId"
                )}
                onSelect={(value: any) => {
                  dispatch(getRaceListByEvent({ eventId: value }) as any);
                  setFieldValue("raceId", null);
                }}
              >
                {eventListForRace?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`events-for-race-list-item-${
                      item?.Id + "-" + item?.EventsNameA + index
                    }`}
                    value={item?.Id}
                  >
                    {locale === "ar" ? item?.EventsNameA : item?.EventsNameE}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                showSearch
                name="raceId"
                submitButton={undefined}
                component={Inputs.Select}
                validateStatus={false}
                optionFilterProp="children"
                loading={raceListByEventStatus === "loading"}
                label={t("form:registration_summary_filter_label_Race")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_Race"
                )}
                onSelect={(value: any) => {
                  dispatch(getRoundListByRace({ raceId: value }) as any);
                  setFieldValue("roundId", null);
                }}
              >
                {raceListByEvent?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`races-for-race-result-list-item-${
                      item?.Id + "-" + item?.RaceNameA + index
                    }`}
                    value={item?.Id}
                  >
                    {item?.RaceDisplayName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                showSearch
                name="roundId"
                submitButton={undefined}
                validateStatus={false}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={roundListByRaceStatus === "loading"}
                label={t("form:registration_summary_filter_label_Round")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_Round"
                )}
              >
                {roundListByRace?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`rounds-for-race-list-item-${
                      item?.Id + "-" + item?.RoundNameA + index
                    }`}
                    value={item?.IdLong}
                  >
                    {locale === "ar" ? item?.RoundNameA : item?.RoundNameE}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col
              xs={24}
              sm={24}
              md={24}
              lg={24}
              xl={6}
              xxl={6}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                marginTop: "5px",
              }}
            >
              <Space>
                <Buttons.Button
                  onClick={() => {
                    resetForm();
                    dispatch(setFilters({}));
                    dispatch(resetPreTestResults());
                  }}
                  filled={false}
                >
                  {t("common:button_text_clear")}
                </Buttons.Button>
                <Buttons.Button onClick={submitForm}>
                  {t("common:button_text_search")}
                </Buttons.Button>
              </Space>
            </Col>
          </Row>
          {/* <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  onClick={() => {
                    resetForm();
                    dispatch(setFilters({}));
                  }}
                  filled={false}
                >
                  {t("common:button_text_clear")}
                </Buttons.Button>
                <Buttons.Button onClick={submitForm}>
                  {t("common:button_text_search")}
                </Buttons.Button>
              </Space>
            </Col>
          </Row> */}
        </Form>
      )}
    </Formik>
  );
}

export default FilterForm;
