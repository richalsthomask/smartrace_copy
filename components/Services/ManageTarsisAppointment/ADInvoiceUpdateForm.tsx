import { Col, Divider, Form, Row, Space } from "antd";
import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { formModalEightToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { updateAbudhabiInvoice } from "../../../store/slices/tarsisAppointmentSlice";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
function ADInvoiceUpdateForm({ cameldetailsId }: { cameldetailsId: any }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const tarsisScheduleSchema = Yup.object().shape({
    ADCamelId: Yup.string()
      .required(() =>
        t("validation:tarsis_ad_invoice_update_ADCamelId_required")
      )
      .nullable(),
    ADInvoiceNumber: Yup.string()
      .required(() =>
        t("validation:tarsis_ad_invoice_update_ADInvoiceNumber_required")
      )
      .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateAbudhabiInvoice(data) as any);
    setSubmitting(false);
    if (updateAbudhabiInvoice.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:tarsis_ad_invoice_update_success"),
          type: "success",
        })
      );
      dispatch(formModalEightToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        ADInvoiceNumber: "",
        ADCamelId: "",
      }}
      validationSchema={tarsisScheduleSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          CamelDetailsId: cameldetailsId,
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
                component={Inputs.Input}
                name="ADInvoiceNumber"
                label={t("form:tarsis_schedule_label_ADInvoiceNumber")}
                placeholder={t(
                  "form:tarsis_schedule_placeholder_ADInvoiceNumber"
                )}
                children={undefined}
                submitButton={undefined}
                maxLength="15"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="ADCamelId"
                label={t("form:tarsis_schedule_label_ADCamelId")}
                placeholder={t("form:tarsis_schedule_placeholder_ADCamelId")}
                children={undefined}
                submitButton={undefined}
                maxLength="15"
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
                    dispatch(formModalEightToggler(false));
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

export default ADInvoiceUpdateForm;
