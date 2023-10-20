import { Col, Divider, Form, Radio, RadioChangeEvent, Row, Space } from "antd";
import { Formik } from "formik";
import React from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { sendAgeBreedCheckMessage } from "../../../store/slices/ageBreedCheckSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { formModalFourToggler } from "../../../store/slices/commonSlice";
import Buttons from "../../Buttons";
import { RadioGroupWrapper } from "../AgeCheck/style";
import { FormLoaderTwo } from "../../Loaders";

function SendPendingBreedCheckMessageForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { breedCheckMessage, breedCheckMessageFetchingStatus } = useSelector(
    (state: any) => state.ageBreedCheck
  );

  const ageBreedCheckPendingMessageSchema = Yup.object().shape({
    Message: Yup.string()
      .required(() => t("validation:age_breed_check_cancel_Message_required"))
      .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(sendAgeBreedCheckMessage(data) as any);
    setSubmitting(false);
    if (sendAgeBreedCheckMessage.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:age_breed_check_pending_message_send_successfully"
          ),
          type: "success",
        })
      );
      dispatch(formModalFourToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return breedCheckMessageFetchingStatus === "loading" ? (
    <FormLoaderTwo />
  ) : (
    <Formik
      initialValues={{
        Message: breedCheckMessage,
        MessageTo: 1,
        Type: 2,
      }}
      enableReinitialize
      validationSchema={ageBreedCheckPendingMessageSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        saveData(data, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, values, isSubmitting, setFieldValue }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <RadioGroupWrapper>
                <p style={{ marginBottom: "10px" }}>
                  {t(
                    "form:age_check_send_pending_message_label_send_message_to"
                  )}
                </p>
                <Radio.Group
                  optionType="button"
                  buttonStyle="solid"
                  value={values.MessageTo}
                  onChange={({ target: { value } }: RadioChangeEvent) => {
                    setFieldValue("MessageTo", value);
                  }}
                  options={[
                    {
                      label: t("form:age_check_send_pending_message_label_all"),
                      value: 0,
                    },
                    {
                      label: t(
                        "form:age_check_send_pending_message_label_pending_result"
                      ),
                      value: 1,
                    },
                  ]}
                />
              </RadioGroupWrapper>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="Message"
                label={t("form:age_check_label_Message")}
                placeholder={t("form:age_check_placeholder_Message")}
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
                    dispatch(formModalFourToggler(false));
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

export default SendPendingBreedCheckMessageForm;
