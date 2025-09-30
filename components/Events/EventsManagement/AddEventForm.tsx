import React from "react";
import dayjs from "dayjs";
import * as Yup from "yup";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { useRouter } from "next/router";
import FormField from "../../FormField";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { StyledCheckbox } from "../../Camel/AgeCheck/style";
import { formModalToggler } from "../../../store/slices/commonSlice";
import {
  createEvent,
  getEventsList,
  updateEvents,
} from "../../../store/slices/eventsSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  Col,
  Divider,
  Form,
  Row,
  Space,
  Select as SelectOption,
  Checkbox,
} from "antd";
import { FormLoader } from "../../Loaders";

function AddEventForm({ setCurrentPage }: { setCurrentPage: any }) {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { eventTypes, eventTypesStatus, eventStatuses, eventStatusesStatus } =
    useSelector((state: any) => state.common);
  const { eventDetail, eventDetailStatus } = useSelector(
    (state: any) => state.events
  );

  const eventSchema = Yup.object().shape({
    EventsNameA: Yup.string()
      .required(() => t("validation:events_EventsNameA_required"))
      .nullable(),
    EventsNameE: Yup.string()
      // .required(() => t("validation:events_EventsNameE_required"))
      .nullable(),
    StartDate: Yup.string()
      .required(() => t("validation:events_StartDate_required"))
      .nullable(),
    EndDate: Yup.string()
      .required(() => t("validation:events_EndDate_required"))
      .nullable(),
    EventStatus: Yup.string().required(() =>
      t("validation:events_EventStatus_required")
    ),
    EventType: Yup.string().required(() =>
      t("validation:events_EventType_required")
    ),
    AccountCode: Yup.number()
      .nullable()
      .typeError(() => t("validation:events_AccountCode_type")),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createEvent(data) as any);
    setSubmitting(false);
    if (createEvent.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:events_created_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(
        getEventsList({
          beginIndex: 0,
          endIndex: 9,
        }) as any
      );
      setCurrentPage(1);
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
    const resultAction = await dispatch(updateEvents(data) as any);
    setSubmitting(false);
    if (updateEvents.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:events_updated_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(
        getEventsList({
          beginIndex: 0,
          endIndex: 9,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return eventDetailStatus === "loading" ? (
    <FormLoader />
  ) : (
    <Formik
      initialValues={{
        EventsNameA: eventDetail ? eventDetail?.EventsNameA : "",
        EventsNameE: eventDetail ? eventDetail?.EventsNameE : "",
        AccountCode: eventDetail ? eventDetail?.AccountCode : null,
        IsMultiRegistration: eventDetail
          ? eventDetail?.IsMultiRegistration
            ? "1"
            : "0"
          : "0",
        TransferVerificationRequired: eventDetail
          ? eventDetail?.TransferVerificationRequired
            ? "1"
            : "0"
          : "0",
        LocalRegistrationOnly: eventDetail
          ? eventDetail?.LocalRegistrationOnly
            ? "1"
            : "0"
          : "0",
        StartDate: eventDetail ? dayjs(eventDetail?.StartDate) : "",
        EndDate: eventDetail ? dayjs(eventDetail?.EndDate) : "",
        EventType: eventDetail ? eventDetail?.EventType : null,
        EventStatus: eventDetail ? eventDetail?.EventStatus : null,
      }}
      enableReinitialize={eventDetail}
      validationSchema={eventSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = eventDetail
          ? {
              ...data,
              Id: eventDetail?.Id,
              StartDate: dayjs(data.StartDate).format("YYYY-MM-DD"),
              EndDate: dayjs(data.EndDate).format("YYYY-MM-DD"),
            }
          : {
              ...data,
              StartDate: dayjs(data.StartDate).format("YYYY-MM-DD"),
              EndDate: dayjs(data.EndDate).format("YYYY-MM-DD"),
            };
        eventDetail
          ? updateData(payload, setErrors, resetForm, setSubmitting)
          : saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting, setFieldValue, values, errors }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="EventsNameA"
                label={t("form:events_label_EventsNameA")}
                placeholder={t("form:events_placeholder_EventsNameA")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="EventsNameE"
                label={t("form:events_label_EventsNameE")}
                placeholder={t("form:events_placeholder_EventsNameE")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="StartDate"
                component={Inputs.Datepicker}
                label={t("form:events_label_StartDate")}
                placeholder={t("form:events_placeholder_StartDate")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="EndDate"
                component={Inputs.Datepicker}
                label={t("form:events_label_EndDate")}
                placeholder={t("form:events_placeholder_EndDate")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="EventType"
                // validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                allowClear
                loading={eventTypesStatus === "loading"}
                label={t("form:events_label_EventType")}
                placeholder={t("form:events_placeholder_EventType")}
              >
                {eventTypes?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`add-event-event-type-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="EventStatus"
                // validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                allowClear
                loading={eventStatusesStatus === "loading"}
                label={t("form:events_label_EventStatus")}
                placeholder={t("form:events_placeholder_EventStatus")}
              >
                {eventStatuses?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`add-event-event-status-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
          </Row>
          <Row gutter={[16, 8]} align="middle">
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <StyledCheckbox>
                <Checkbox
                  checked={values?.IsMultiRegistration === "1" ? true : false}
                  onChange={(e: any) => {
                    if (e.target.checked) {
                      setFieldValue("IsMultiRegistration", "1");
                    } else {
                      setFieldValue("IsMultiRegistration", "0");
                    }
                  }}
                >
                  {t("form:events_label_IsMultiRegistration")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="AccountCode"
                label={t("form:events_label_AccountCode")}
                placeholder={t("form:events_placeholder_AccountCode")}
                children={undefined}
                submitButton={undefined}
                maxLength="16"
              />
            </Col>
          </Row>
          <Row gutter={[16, 8]} align="middle">
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <StyledCheckbox>
                <Checkbox
                  checked={
                    values?.TransferVerificationRequired === "1" ? true : false
                  }
                  onChange={(e: any) => {
                    if (e.target.checked) {
                      setFieldValue("TransferVerificationRequired", "1");
                    } else {
                      setFieldValue("TransferVerificationRequired", "0");
                    }
                  }}
                >
                  {t("form:events_label_TransferVerificationRequired")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <StyledCheckbox>
                <Checkbox
                  checked={values?.LocalRegistrationOnly === "1" ? true : false}
                  onChange={(e: any) => {
                    if (e.target.checked) {
                      setFieldValue("LocalRegistrationOnly", "1");
                    } else {
                      setFieldValue("LocalRegistrationOnly", "0");
                    }
                  }}
                >
                  {t("form:events_label_LocalRegistrationOnly")}
                </Checkbox>
              </StyledCheckbox>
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

export default AddEventForm;
