import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import { Formik } from "formik";
import React, { useCallback, useEffect, useState } from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { ENDINDEX } from "../../../lib/constants";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  getCamelSearchList,
  getParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { useRouter } from "next/router";
import {
  getEventsListForRace,
  getRaceListByEvent,
  getRoundListByRace,
} from "../../../store/slices/eventsSlice";
import Buttons from "../../Buttons";
import {
  getRaceRegistrationList,
  resetraceRegistrations,
  setFilters,
} from "../../../store/slices/raceRegistrationSlice";
import moment from "moment";
import dayjs from "dayjs";
import { debounce } from "lodash";
import { toast } from "react-toastify";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function FilterForm({
  setSelectedRoundId,
  setSelectedEventId,
  setSelectedRaceId,
}: {
  setSelectedRoundId: any;
  setSelectedEventId: any;
  setSelectedRaceId: any;
}) {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  useEffect(() => {
    dispatch(getEventsListForRace({}) as any);
  }, [dispatch]);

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
        participantId: null,
        microchipNumber: null,
        eventId: null,
        raceDateFrom: null,
        raceDateTo: null,
        raceId: null,
        roundId: null,
      }}
      onSubmit={(data) => {
        if (
          !data?.eventId &&
          !data?.participantId &&
          !data.microchipNumber &&
          !data?.raceId &&
          !data?.roundId &&
          !data?.raceDateFrom &&
          !data?.raceDateTo
        ) {
          dispatch(
            createNotification({
              message: t("validation_at_least_one_input_required"),
              type: "error",
            })
          );
          return;
        }
        const payload = {
          eventId: data?.eventId || "",
          participantId: data?.participantId || "",
          microchipNumber: data?.microchipNumber || "",
          raceId: data?.raceId || "",
          roundId: data?.roundId || "",
          raceDateFrom: data?.raceDateFrom
            ? dayjs(data?.raceDateFrom).format("YYYY-MM-DD")
            : "",
          raceDateTo: data?.raceDateTo
            ? dayjs(data?.raceDateTo).format("YYYY-MM-DD")
            : "",
        };
        dispatch(
          getRaceRegistrationList({
            ...payload,
            beginIndex: "",
            endIndex: "",
          }) as any
        );
        dispatch(setFilters(payload));
      }}
    >
      {({ submitForm, resetForm, setFieldValue, values }) => (
        <Form autoComplete="off" layout="vertical">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                showSearch
                isSearchable
                allowClear
                // onSelect={submitForm}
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
                // onSelect={submitForm}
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
            {/* </Row>
          <Row gutter={[16, 8]}> */}
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                format="DD/MM/YYYY"
                name="raceDateFrom"
                component={Inputs.Datepicker}
                validateStatus={false}
                label={t("form:registration_summary_filter_label_raceDateFrom")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_raceDateFrom"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                format="DD/MM/YYYY"
                name="raceDateTo"
                component={Inputs.Datepicker}
                validateStatus={false}
                label={t("form:registration_summary_filter_label_raceDateTo")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_raceDateTo"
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
                  setSelectedEventId(value);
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
                  setSelectedRaceId(value);
                  dispatch(getRoundListByRace({ raceId: value }) as any);
                  setFieldValue("roundId", null);
                }}
              >
                {raceListByEvent?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`races-for-race-list-item-${
                      item?.Id + "-" + item?.RaceNameA + index
                    }`}
                    value={item?.Id}
                  >
                    {item?.RaceDisplayName || locale === "ar"
                      ? item?.RaceDisplayName
                      : item?.RaceNameE}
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
                onSelect={(value: any) => {
                  setSelectedRoundId(value);
                }}
                onClear={() => setSelectedRoundId(null)}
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
              xl={4}
              xxl={4}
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
                    dispatch(resetraceRegistrations());
                    setSelectedEventId(null);
                    setSelectedRaceId(null);
                    setSelectedRoundId(null);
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
                    dispatch(resetraceRegistrations());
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
