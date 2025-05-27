import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  getEventsListForRace,
  getRaceListByEvent,
} from "../../../store/slices/eventsSlice";
import { Formik } from "formik";
import { Col, Form, Row, Select as SelectOption } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import {
  getResultSummaryList,
  setFilters,
} from "../../../store/slices/resultsSummarySlice";
import * as Yup from "yup";
import Buttons from "../../Buttons";

function EventRaceSelection() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    dispatch(getEventsListForRace({}) as any);
  }, [dispatch]);

  const validationSchema = Yup.object().shape({
    eventId: Yup.number().required(() =>
      t("validation:trophy_qualification_EventId_required")
    ),
    raceId: Yup.number().required(() =>
      t("validation:trophy_qualification_raceId_required")
    ),
    // roundId: Yup.number().required(() =>
    //   t("validation:trophy_qualification_roundId_required")
    // ),
  });

  const {
    eventListForRace,
    eventListForRaceStatus,
    raceListByEvent,
    raceListByEventStatus,
  } = useSelector((state: any) => state.events);

  return (
    <Formik
      initialValues={{
        eventId: null,
        raceId: null,
      }}
      validationSchema={validationSchema}
      onSubmit={(data) => {
        const payload = {
          eventId: data?.eventId || "",
          raceId: data?.raceId || "",
        };
        dispatch(setFilters(payload));
        dispatch(
          getResultSummaryList({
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
                showSearch
                allowClear
                name="eventId"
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
                allowClear
                name="raceId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={raceListByEventStatus === "loading"}
                label={t("form:registration_summary_filter_label_Race")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_Race"
                )}
                onSelect={submitForm}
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
              <Buttons.Button onClick={submitForm} style={{}}>
                {t("common:button_text_refresh")}
              </Buttons.Button>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default EventRaceSelection;
