import _ from "lodash";
import dayjs from "dayjs";
import * as Yup from "yup";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { FormWrapper } from "./style";
import FormField from "../../FormField";
import { useTranslation } from "react-i18next";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { formModalFiveToggler } from "../../../store/slices/commonSlice";
import { getProofingConfigDetails } from "../../../store/slices/proofingRequestSlice";
import {
  formatDateWithDayJs,
  generateTimeArray,
  weekDays,
} from "../../../lib/utils";
import {
  Checkbox,
  Col,
  Divider,
  Form,
  Radio,
  RadioChangeEvent,
  Row,
  Skeleton,
  Space,
} from "antd";

function ProofingConfigurationForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [initialValues, setInitialValues] = useState<any>({
    proofingType: 1,
    noOfBookingPerSlot: 0,
    noOfBookingDays: 0,
    weekdays: [],
    availableTimes: [],
    StopDay: null,
    sendAutomaticReport: "False",
  });

  const { proofingType, proofingTypeStatus } = useSelector(
    (state: any) => state.common
  );
  const { proofingConfigDetails, proofingConfigDetailsStatus } = useSelector(
    (state: any) => state.proofinRequest
  );

  useEffect(() => {
    if (proofingConfigDetailsStatus === "succeeded" && proofingConfigDetails) {
      /**
       * * No of Booking Per Slot
       */
      const noOfBookingPerSlot = parseInt(
        _.find(proofingConfigDetails, { ConfigKey: 1 })?.ConfigValue
      );
      /**
       * * Available Times
       */
      const availableTimes = _.find(proofingConfigDetails, { ConfigKey: 2 });
      const availableTimesTemp = _.split(availableTimes.ConfigValue, ";");
      /**
       * * Available Days
       */
      const availableDays = _.find(proofingConfigDetails, { ConfigKey: 3 });
      const availableDaysTemp = _.split(availableDays.ConfigValue, ";");
      /**
       * * No of Booking Days
       */
      const noOfBookingDays = parseInt(
        _.find(proofingConfigDetails, { ConfigKey: 4 })?.ConfigValue
      );
      /**
       * * No of Booking Days
       */
      const StopDay = _.find(proofingConfigDetails, {
        ConfigKey: 5,
      })?.ConfigValue;
      /**
       * * Send Automatic Report
       */
      const sendAutomaticReport = _.find(proofingConfigDetails, {
        ConfigKey: 6,
      })?.ConfigValue;
      /**
       * * Updating the initial values
       */
      setInitialValues({
        proofingType: availableTimes?.ProofingType,
        weekdays: availableDaysTemp,
        availableTimes: availableTimesTemp,
        noOfBookingPerSlot: noOfBookingPerSlot,
        noOfBookingDays: noOfBookingDays,
        StopDay: dayjs(formatDateWithDayJs(StopDay)),
        sendAutomaticReport: sendAutomaticReport,
      });
    }
  }, [proofingConfigDetailsStatus, proofingConfigDetails]);

  const proofinConfigurationSchema = Yup.object().shape({
    noOfBookingPerSlot: Yup.string()
      .matches(/^[0-9]+$/, () =>
        t("validation:proofing_configuration_noOfBookingPerSlot_validNumber")
      )
      .required(() =>
        t("validation:proofing_configuration_noOfBookingPerSlot_required")
      ),
    noOfBookingDays: Yup.string()
      .matches(/^[0-9]+$/, () =>
        t("validation:proofing_configuration_noOfBookingDays_validNumber")
      )
      .required(() =>
        t("validation:proofing_configuration_noOfBookingDays_required")
      ),
  });

  return (
    <FormWrapper>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={proofinConfigurationSchema}
        onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
          const payload = {
            ...data,
            StopDay: dayjs(data.StopDay).format("DD/MM/YYYY"),
          };
          console.log("payload", payload);
        }}
      >
        {({
          submitForm,
          resetForm,
          setFieldValue,
          values,
          errors,
          isSubmitting,
        }) => (
          <Form layout="vertical" autoComplete="off">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                {proofingTypeStatus === "loading" ? (
                  <Skeleton.Button active block size="large" />
                ) : (
                  <div
                    style={{
                      marginBottom: "20px",
                    }}
                  >
                    <p style={{ marginBottom: "10px" }}>
                      {t("form:proofing_configuration_label_proofing_type")}
                    </p>
                    <Radio.Group
                      optionType="button"
                      buttonStyle="solid"
                      value={values.proofingType}
                      onChange={({ target: { value } }: RadioChangeEvent) => {
                        console.log("radio1 checked", value);
                        setFieldValue("proofingType", value);
                        dispatch(
                          getProofingConfigDetails({
                            proofingType: value,
                          }) as any
                        );
                      }}
                      options={_.map(proofingType, (type, index) => ({
                        label: type?.name,
                        value: type?.id,
                      }))}
                    />
                  </div>
                )}
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                {proofingConfigDetailsStatus === "loading" ? (
                  <Skeleton.Input active block size="large" />
                ) : (
                  <FormField
                    component={Inputs.Input}
                    name="noOfBookingPerSlot"
                    label={t(
                      "form:proofing_configuration_label_No_Of_booking_per_slot"
                    )}
                    placeholder={t(
                      "form:proofing_configuration_placeholder_No_Of_booking_per_slot"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                )}
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <div
                  style={{
                    marginBottom: "20px",
                  }}
                >
                  {proofingConfigDetailsStatus === "loading" ? null : (
                    <p style={{ marginBottom: "10px" }}>
                      {t("form:proofing_configuration_label_available_times")}
                    </p>
                  )}
                  {proofingConfigDetailsStatus === "loading" ? (
                    <Row gutter={[16, 8]}>
                      {_.times(14, (index) => (
                        <Col span={4}>
                          <Skeleton.Button active block />
                        </Col>
                      ))}
                    </Row>
                  ) : (
                    <Row gutter={[16, 8]}>
                      {_.map(
                        generateTimeArray("08:00", "17:45", 15),
                        (time, index) => (
                          <Col span={4}>
                            <Buttons.Button
                              fullWidth
                              style={{
                                width: "100%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                              filled={_.includes(values?.availableTimes, time)}
                              onClick={() => {
                                if (_.includes(values?.availableTimes, time)) {
                                  const temp = [...values?.availableTimes];
                                  _.remove(temp, (item) => item == time);
                                  setFieldValue("availableTimes", temp);
                                } else {
                                  setFieldValue("availableTimes", [
                                    ...values?.availableTimes,
                                    time,
                                  ]);
                                }
                              }}
                            >
                              {time}
                            </Buttons.Button>
                          </Col>
                        )
                      )}
                    </Row>
                  )}
                </div>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <div
                  style={{
                    marginBottom: "20px",
                  }}
                >
                  {proofingConfigDetailsStatus === "loading" ? null : (
                    <p style={{ marginBottom: "10px" }}>
                      {t("form:proofing_configuration_label_available_days")}
                    </p>
                  )}
                  {proofingConfigDetailsStatus === "loading" ? (
                    <Row gutter={[16, 8]}>
                      {_.times(6, (index) => (
                        <Col span={4}>
                          <Skeleton.Button active block />
                        </Col>
                      ))}
                    </Row>
                  ) : (
                    <Row gutter={[16, 8]}>
                      {_.map(weekDays(t), (item, index) => (
                        <Col span={3}>
                          <Checkbox
                            key={`weekdays-item-${index}`}
                            checked={_.includes(values?.weekdays, item?.value)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("weekdays", [
                                  ...values?.weekdays,
                                  item?.value,
                                ]);
                              } else {
                                const temp = [...values?.weekdays];
                                setFieldValue(
                                  "weekdays",
                                  _.filter(temp, (i) => i !== item?.value)
                                );
                              }
                            }}
                          >
                            {item?.name}
                          </Checkbox>
                        </Col>
                      ))}
                    </Row>
                  )}
                </div>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                {proofingConfigDetailsStatus === "loading" ? (
                  <Skeleton.Input active block size="large" />
                ) : (
                  <FormField
                    component={Inputs.Input}
                    name="noOfBookingDays"
                    label={t(
                      "form:proofing_configuration_label_No_Of_booking_days"
                    )}
                    placeholder={t(
                      "form:proofing_configuration_placeholder_No_Of_booking_days"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                )}
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                {proofingConfigDetailsStatus === "loading" ? (
                  <Skeleton.Input active block size="large" />
                ) : (
                  <FormField
                    format="DD/MM/YYYY"
                    name="StopDay"
                    component={Inputs.Datepicker}
                    label={t("form:proofing_configuration_label_StopDay")}
                    placeholder={t(
                      "form:proofing_configuration_placeholder_StopDay"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                )}
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <Checkbox
                  checked={values?.sendAutomaticReport === "True"}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFieldValue("sendAutomaticReport", "True");
                    } else {
                      setFieldValue("sendAutomaticReport", "False");
                    }
                  }}
                >
                  {t(
                    "form:smart_race_configuration_label_send_message_for_cash_payment"
                  )}
                </Checkbox>
              </Col>
            </Row>
            <Divider />
            <Row justify="end">
              <Col>
                <Space>
                  <Buttons.Button
                    filled={false}
                    onClick={() => {
                      dispatch(formModalFiveToggler(false));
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
    </FormWrapper>
  );
}

export default ProofingConfigurationForm;
