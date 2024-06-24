import { Col, Form, Row, Space, message } from "antd";
import { Formik } from "formik";
import React from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import * as Yup from "yup";
import { sendQualifiedMessage } from "../../../store/slices/raceRegistrationSlice";
import Buttons from "../../Buttons";
import { FormLoaderTwo } from "../../Loaders";
import { filter, forEach } from "lodash";

function QualifiedMessageForm({ selectedRoundId }: { selectedRoundId: any }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );
  const { filters } = useSelector((state: any) => state.raceRegistrations);

  const validationSchema = Yup.object().shape({
    message: Yup.string().required(() =>
      t("validation:race_qualified_message_message_required")
    ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(sendQualifiedMessage(data) as any);
    setSubmitting(false);
    if (sendQualifiedMessage.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:race_qualified_message_created_successfully"),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
    }
  };

  return localizedStringByCodeStatus === "loading" ? (
    <FormLoaderTwo />
  ) : (
    <Formik
      initialValues={{
        message: localizedStringByCode,
      }}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        delete filters.beginIndex;
        delete filters.endIndex;
        const payload = {
          ...filters,
          message: data.message,
          roundId: selectedRoundId,
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}>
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
              <FormField
                component={Inputs.TextArea}
                name="message"
                label={t("form:race_qualified_message_label_message")}
                placeholder={t(
                  "form:race_qualified_message_placeholder_message"
                )}
                children={undefined}
                submitButton={undefined}
                rows={10}
              />
            </Col>
          </Row>
          <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    dispatch(formModalTwoToggler(false));
                  }}>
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

export default QualifiedMessageForm;
