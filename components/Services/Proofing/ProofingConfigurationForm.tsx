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
import {
  getProofingConfigDetails,
  updateProofingConfig,
} from "../../../store/slices/proofingRequestSlice";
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
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { useRouter } from "next/router";

function ProofingConfigurationForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  const [initialValues, setInitialValues] = useState<any>({
    ProofingType: 1,
    Key1: 0,
    Key2: [],
    Key3: [],
    Key4: 0,
    Key5: null,
    Key6: "False",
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
        ProofingType: availableTimes?.ProofingType,
        Key1: noOfBookingPerSlot,
        Key2: availableTimesTemp,
        Key3: availableDaysTemp,
        Key4: noOfBookingDays,
        Key5: dayjs(formatDateWithDayJs(StopDay)),
        Key6: sendAutomaticReport,
      });
    }
  }, [proofingConfigDetailsStatus, proofingConfigDetails]);

  const proofinConfigurationSchema = Yup.object().shape({
    Key1: Yup.string()
      .matches(/^[0-9]+$/, () =>
        t("validation:proofing_configuration_noOfBookingPerSlot_validNumber")
      )
      .required(() =>
        t("validation:proofing_configuration_noOfBookingPerSlot_required")
      ),
    Key4: Yup.string()
      .matches(/^[0-9]+$/, () =>
        t("validation:proofing_configuration_noOfBookingDays_validNumber")
      )
      .required(() =>
        t("validation:proofing_configuration_noOfBookingDays_required")
      ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateProofingConfig(data) as any);
    setSubmitting(false);
    if (updateProofingConfig.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:proofing_request_configuration_update_success"),
          type: "success",
        })
      );
      dispatch(formModalFiveToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <FormWrapper>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={proofinConfigurationSchema}
        onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
          const payload = {
            ...data,
            Key5: dayjs(data.Key5).format("DD/MM/YYYY"),
            Key2: _.join(data?.Key2, ";"),
            Key3: _.join(data?.Key3, ";"),
          };
          saveData(payload, setErrors, resetForm, setSubmitting);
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
                      value={values.ProofingType}
                      onChange={({ target: { value } }: RadioChangeEvent) => {
                        setFieldValue("ProofingType", value);
                        dispatch(
                          getProofingConfigDetails({
                            proofingType: value,
                          }) as any
                        );
                      }}
                      options={_.map(proofingType, (type, index) => ({
                        label:
                          router.locale === "en"
                            ? type?.englishName
                            : type?.arabicName,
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
                    name="Key1"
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
                              filled={_.includes(values?.Key2, time)}
                              onClick={() => {
                                if (_.includes(values?.Key2, time)) {
                                  const temp = [...values?.Key2];
                                  _.remove(temp, (item) => item == time);
                                  setFieldValue("Key2", temp);
                                } else {
                                  setFieldValue("Key2", [
                                    ...values?.Key2,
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
                            checked={_.includes(values?.Key3, item?.value)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("Key3", [
                                  ...values?.Key3,
                                  item?.value,
                                ]);
                              } else {
                                const temp = [...values?.Key3];
                                setFieldValue(
                                  "Key3",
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
                    name="Key4"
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
                    name="Key5"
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
                  checked={values?.Key6 === "True"}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFieldValue("Key6", "True");
                    } else {
                      setFieldValue("Key6", "False");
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
