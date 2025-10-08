import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  getEventsListForRace,
  getRaceListByEvent,
} from "../../../store/slices/eventsSlice";
import { Formik } from "formik";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { formModalToggler } from "../../../store/slices/commonSlice";
import {
  createNews,
  getNewsList,
  updateNews,
} from "../../../store/slices/newsSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import * as Yup from "yup";

function AddNewsForm() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { selectedNews } = useSelector((state: any) => state.news);

  useEffect(() => {
    dispatch(getEventsListForRace({}) as any);
  }, [dispatch]);

  useEffect(() => {
    if (selectedNews?.EventId) {
      dispatch(
        getRaceListByEvent({ eventId: selectedNews?.EventId || "" }) as any
      );
    }
  }, [selectedNews]);

  const {
    eventListForRace,
    eventListForRaceStatus,
    raceListByEvent,
    raceListByEventStatus,
  } = useSelector((state: any) => state.events);

  const validationSchema = Yup.object().shape({
    NewsTitle: Yup.string().required(() =>
      t("validation:news_management_NewsTitle_required")
    ),
    NewsDescription: Yup.string().required(() =>
      t("validation:news_management_NewsDescription_required")
    ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createNews(data) as any);
    setSubmitting(false);
    if (createNews.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:news_management_news_created_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(
        getNewsList({
          beginIndex: 0,
          endIndex: 9,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  const updateData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateNews(data) as any);
    setSubmitting(false);
    if (updateNews.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:news_management_news_updated_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(
        getNewsList({
          beginIndex: 0,
          endIndex: 9,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        eventId: selectedNews ? selectedNews?.EventId : null,
        RaceId: selectedNews ? selectedNews?.RaceId : null,
        NewsTitle: selectedNews ? selectedNews?.NewsTitle : "",
        NewsDescription: selectedNews ? selectedNews?.NewsDescription : "",
      }}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = selectedNews
          ? {
              RaceId: data?.RaceId,
              Id: selectedNews?.Id,
              NewsTitle: data?.NewsTitle,
              NewsDescription: data?.NewsDescription,
            }
          : {
              RaceId: data?.RaceId,
              NewsTitle: data?.NewsTitle,
              NewsDescription: data?.NewsDescription,
            };
        selectedNews
          ? updateData(payload, setErrors, resetForm, setSubmitting)
          : saveData(payload, setErrors, resetForm, setSubmitting);
      }}
      enableReinitialize={selectedNews}
      validationSchema={validationSchema}
    >
      {({ submitForm, resetForm, setFieldValue, values, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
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
                  setFieldValue("RaceId", null);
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
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="RaceId"
                submitButton={undefined}
                component={Inputs.Select}
                validateStatus={false}
                optionFilterProp="children"
                loading={raceListByEventStatus === "loading"}
                label={t("form:registration_summary_filter_label_Race")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_Race"
                )}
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
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="NewsTitle"
                label={t("form:news_management_add_label_NewsTitle")}
                placeholder={t(
                  "form:news_management_add_placeholder_NewsTitle"
                )}
                children={undefined}
                submitButton={undefined}
                maxLength="200"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="NewsDescription"
                label={t("form:news_management_add_label_NewsDescription")}
                placeholder={t(
                  "form:news_management_add_placeholder_NewsDescription"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
          </Row>
          <Divider />
          <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    dispatch(formModalToggler(false));
                  }}
                >
                  {t("common:button_text_cancel")}
                </Buttons.Button>
                <Buttons.Button onClick={submitForm} loading={isSubmitting}>
                  {t("common:button_text_save")}
                </Buttons.Button>
              </Space>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default AddNewsForm;
