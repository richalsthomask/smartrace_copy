import { Col, Divider, Form, Row, Space } from "antd";
import { Formik } from "formik";
import React from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { formModalTenToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { rejectRegistrationRenewalRequest } from "../../../store/slices/registrationRenewalSlice";

function RegistrationRenewalRejectForm({
  recordToDelete,
}: {
  recordToDelete: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const ageBreedCheckCancelSchema = Yup.object().shape({
    Comments: Yup.string().required(() =>
      t("validation:tahjeen_hold_result_cancel_Comment_required")
    ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(
      rejectRegistrationRenewalRequest(data) as any
    );
    setSubmitting(false);
    if (rejectRegistrationRenewalRequest.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:tahjeen_hold_result_cancel_success"),
          type: "success",
        })
      );
      dispatch(formModalTenToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        Comments: "",
        RenewalId: recordToDelete?.RenewalId,
      }}
      validationSchema={ageBreedCheckCancelSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        saveData(data, setErrors, resetForm, setSubmitting);
      }}>
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="Comments"
                label={t("form:tahjeen_hold_result_cancel_label_Comment")}
                placeholder={t(
                  "form:tahjeen_hold_result_cancel_placeholder_Comment"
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
                    dispatch(formModalTenToggler(false));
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

export default RegistrationRenewalRejectForm;
