import { Col, Divider, Form, Row, Space } from "antd";
import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { holdUnHoldResultByAgeBreedCheck } from "../../../store/slices/ageBreedCheckSlice";
import { useRouter } from "next/router";

function HoldUnholdBreedCheckForm({
  selectedAgeBreedCheckId,
  setFetchDataNow,
}: {
  selectedAgeBreedCheckId: any;
  setFetchDataNow: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale } = useRouter();

  const ageBreedCheckCancelSchema = Yup.object().shape({
    RequestComment: Yup.string()
      .required(() =>
        t("validation:age_breed_check_cancel_RequestComment_required")
      )
      .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    setFetchDataNow(false);
    const resultAction = await dispatch(
      holdUnHoldResultByAgeBreedCheck(data) as any
    );
    setSubmitting(false);
    if (holdUnHoldResultByAgeBreedCheck.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:age_breed_check_holdunhold_successfully", {
            type: locale === "ar" ? "تكاثر" : "Breed",
            IsBlocked:
              selectedAgeBreedCheckId?.HoldResult === "True"
                ? locale === "ar"
                  ? "يمسك"
                  : "Hold"
                : locale === "ar"
                ? "عدم الانتظار"
                : "Un Hold",
          }),
          type: "success",
        })
      );
      dispatch(formModalThreeToggler(false));
      setFetchDataNow(true);
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        RequestComment: "",
        Id: selectedAgeBreedCheckId?.Id,
        HoldResult: selectedAgeBreedCheckId?.HoldResult,
      }}
      validationSchema={ageBreedCheckCancelSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        saveData(data, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="RequestComment"
                label={t("form:age_breed_check_cancel_label_RequestComment")}
                placeholder={t(
                  "form:age_breed_check_cancel_placeholder_RequestComment"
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
                    dispatch(formModalThreeToggler(false));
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

export default HoldUnholdBreedCheckForm;
