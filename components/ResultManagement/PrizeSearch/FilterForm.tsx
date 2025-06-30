import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { getParticipantSearchList } from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { Formik } from "formik";
import { Checkbox, Col, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { StyledCheckbox } from "../../Camel/AgeCheck/style";
import { useRouter } from "next/router";
import Buttons from "../../Buttons";
import {
  getPrizeSearchList,
  resetPrizeSearchList,
  setFilters,
} from "../../../store/slices/prizeSearchSlice";
import { getEventsListForRace } from "../../../store/slices/eventsSlice";
import moment from "moment";
import dayjs from "dayjs";
import * as Yup from "yup";
import { debounce } from "lodash";

function FilterForm() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { locale } = useRouter();

  useEffect(() => {
    dispatch(getEventsListForRace({}) as any);
  }, [dispatch]);

  const [searchText, setSearchText] = useState<string | null>(null);

  const { participantsList, participantListStatus } = useSelector(
    (state: any) => state.common
  );
  const { eventListForRace, eventListForRaceStatus } = useSelector(
    (state: any) => state.events
  );

  const validationSchema = Yup.object().shape({
    eventId: Yup.number().required(() =>
      t("validation:trophy_qualification_EventId_required")
    ),
    participantId: Yup.number().required(() =>
      t("validation:trophy_qualification_participantId_required")
    ),
  });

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
        asTrainer: false,
        participantId: null,
        eventId: null,
        periodFrom: null,
        periodTo: null,
      }}
      validationSchema={validationSchema}
      onSubmit={(data) => {
        const payload = {
          eventId: data?.eventId || "",
          participantId: data?.participantId || "",
          periodFrom: data?.periodFrom
            ? dayjs(data?.periodFrom).format("YYYY-MM-DD")
            : "",
          periodTo: data?.periodTo
            ? dayjs(data?.periodTo).format("YYYY-MM-DD")
            : "",
          asTrainer: data?.asTrainer ? "True" : "False",
        };
        dispatch(
          getPrizeSearchList({
            ...payload,
            beginIndex: "",
            endIndex: "",
          }) as any
        );
        dispatch(setFilters(payload));
      }}
    >
      {({ submitForm, resetForm, setFieldValue, values }) => (
        <Form layout="vertical">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                showSearch
                isSearchable
                allowClear
                name="participantId"
                // validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                // onSearchClick={handleParticipantSearchClick}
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
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <StyledCheckbox
                style={{
                  marginTop: "40px",
                }}
              >
                <Checkbox
                  checked={values?.asTrainer}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFieldValue("asTrainer", true);
                    } else {
                      setFieldValue("asTrainer", false);
                    }
                  }}
                >
                  {t("common:new_race_registration_is_trainer_label_IsTrainer")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
          </Row>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
              <FormField
                showSearch
                name="eventId"
                // validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={eventListForRaceStatus === "loading"}
                label={t("form:registration_summary_filter_label_EventId")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_EventId"
                )}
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
                format="DD/MM/YYYY"
                name="periodFrom"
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
                name="periodTo"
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
                    dispatch(resetPrizeSearchList());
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
