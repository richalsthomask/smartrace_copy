import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { Col, Divider, Form, Row, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import {
  createAgeBreedCheckAppointments,
  getAgeBreedCheckAppointments,
} from "../../../store/slices/ageBreedCheckSlice";
import dayjs from "dayjs";
import { useRouter } from "next/router";

function BreedCheckAppointmentForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const ageBreedCheckAppointmentCancelSchema = Yup.object().shape({
    AppointmentDate: Yup.string()
      .required(() =>
        t("validation:age_breed_check_appointment_AppointmentDate_required")
      )
      .nullable(),
    ContactPerson: Yup.string()
      .required(() =>
        t("validation:age_breed_check_appointment_ContactPerson_required")
      )
      .nullable(),
    ContactNumber: Yup.string()
      .required(() =>
        t("validation:age_breed_check_appointment_ContactNumber_required")
      )
      .nullable(),
    Comments: Yup.string()
      .required(() =>
        t("validation:age_breed_check_appointment_Comments_required")
      )
      .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(
      createAgeBreedCheckAppointments(data) as any
    );
    setSubmitting(false);
    if (createAgeBreedCheckAppointments.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:age_breed_check_appointment_created_successfully",
            {
              type: router.locale === "ar" ? "تكاثر" : "Breed",
            }
          ),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(
        getAgeBreedCheckAppointments({
          checkId: router?.query?.BreedCheckId,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        ContactPerson: "",
        ContactNumber: "",
        Comments: "",
        AppointmentDate: "",
      }}
      validationSchema={ageBreedCheckAppointmentCancelSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          CheckId: router?.query?.BreedCheckId,
          AppointmentDate: dayjs(data.AppointmentDate).format("YYYY-MM-DD"),
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                format="DD/MM/YYYY"
                name="AppointmentDate"
                component={Inputs.Datepicker}
                label={t(
                  "form:age_breed_check_appointment_label_AppointmentDate"
                )}
                placeholder={t(
                  "form:age_breed_check_appointment_placeholder_AppointmentDate"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="ContactPerson"
                label={t(
                  "form:age_breed_check_appointment_label_ContactPerson"
                )}
                placeholder={t(
                  "form:age_breed_check_appointment_placeholder_ContactPerson"
                )}
                children={undefined}
                submitButton={undefined}
                maxLength="100"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="ContactNumber"
                label={t(
                  "form:age_breed_check_appointment_label_ContactNumber"
                )}
                placeholder={t(
                  "form:age_breed_check_appointment_placeholder_ContactNumber"
                )}
                children={undefined}
                submitButton={undefined}
                maxLength="10"
                number={true}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="Comments"
                label={t("form:age_check_appointment_label_Comments")}
                placeholder={t(
                  "form:age_check_appointment_placeholder_Comments"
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

export default BreedCheckAppointmentForm;
