import { Col, Divider, Form, Row, Space } from "antd";
import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { colors } from "../../../lib/constants";
import { cancelTahjeenHoldResult } from "../../../store/slices/tahjeenHoldResultSlice";

function CancelTahjeenHoldResultForm({
  cancelTahjeenHoldResultState,
  fetchData,
}: {
  cancelTahjeenHoldResultState: any;
  fetchData: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const ageBreedCheckCancelSchema = Yup.object().shape({
    Comment: Yup.string().required(() =>
      t("validation:tahjeen_hold_result_cancel_Comment_required")
    ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(cancelTahjeenHoldResult(data) as any);
    setSubmitting(false);
    if (cancelTahjeenHoldResult.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:tahjeen_hold_result_cancel_success"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      fetchData();
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        Comment: "Cancelled due to Tahjeen failed",
        RaceResultId: cancelTahjeenHoldResultState,
      }}
      //   validationSchema={ageBreedCheckCancelSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        saveData(data, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <p
                style={{
                  margin: 0,
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: colors.GREYOFDARKNESS,
                }}
              >
                {t("common:tahjeen_hold_result_cancel_confirm_text")}
              </p>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="Comment"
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

export default CancelTahjeenHoldResultForm;
