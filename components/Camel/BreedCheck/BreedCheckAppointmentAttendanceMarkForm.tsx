import { Formik } from "formik";
import React from "react";
import {
  getAgeBreedCheckAppointments,
  updateAgeBreedCheckAppointment,
} from "../../../store/slices/ageBreedCheckSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { Col, Divider, Form, Row, Space } from "antd";
import FormField from "../../FormField";
import Buttons from "../../Buttons";
import Inputs from "../../Inputs";
import dayjs from "dayjs";

function BreedCheckAppointmentAttendanceMarkForm({
  selectedAppointmentId,
}: {
  selectedAppointmentId: any;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const ageBreedCheckAppointmentCancelSchema = Yup.object().shape({
    AttendedDate: Yup.string()
      .required(() =>
        t("validation:age_breed_check_appointment_AttendedDate_required")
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
      updateAgeBreedCheckAppointment(data) as any
    );
    setSubmitting(false);
    if (updateAgeBreedCheckAppointment.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:age_breed_check_appointment_mark_attendance_created_successfully",
            {
              type: router.locale === "ar" ? "تكاثر" : "Breed",
            }
          ),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
      dispatch(
        getAgeBreedCheckAppointments({
          checkId: router?.query?.AgeCheckId,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        Comments: "",
        AttendedDate: "",
      }}
      validationSchema={ageBreedCheckAppointmentCancelSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          Id: selectedAppointmentId,
          AttendedDate: dayjs(data.AttendedDate).format("YYYY-MM-DD"),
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
                name="AttendedDate"
                component={Inputs.Datepicker}
                label={t("form:age_breed_check_appointment_label_AttendedDate")}
                placeholder={t(
                  "form:age_breed_check_appointment_placeholder_AttendedDate"
                )}
                children={undefined}
                submitButton={undefined}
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
                    dispatch(formModalTwoToggler(false));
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

export default BreedCheckAppointmentAttendanceMarkForm;
