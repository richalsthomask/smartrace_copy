import { Col, Divider, Form, Row, Space } from "antd";
import dayjs from "dayjs";
import { Formik } from "formik";
import { useRouter } from "next/router";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import FormField from "../../../FormField";
import Inputs from "../../../Inputs";
import Buttons from "../../../Buttons";
import { formModalToggler } from "../../../../store/slices/commonSlice";
import {
  createFineAppointments,
  getFineDetailById,
} from "../../../../store/slices/fineSlice";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";

function FineAppointmentForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const ageBreedCheckAppointmentCancelSchema = Yup.object().shape({
    AppointmentDate: Yup.string()
      .required(() =>
        t("validation:age_breed_check_appointment_AppointmentDate_required")
      )
      .nullable(),
    ContcatPerson: Yup.string()
      .required(() =>
        t("validation:age_breed_check_appointment_ContactPerson_required")
      )
      .nullable(),
    ContactNumber: Yup.number()
      .required(() =>
        t("validation:age_breed_check_appointment_ContactNumber_required")
      )
      .typeError(() =>
        t("validation:age_breed_check_appointment_ContactNumber_type")
      )
      .nullable(),
    // Comments: Yup.string()
    //   .required(() =>
    //     t("validation:age_breed_check_appointment_Comments_required")
    //   )
    //   .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createFineAppointments(data) as any);
    setSubmitting(false);
    if (createFineAppointments.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:fine_detail_appointment_create_success"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(
        getFineDetailById({
          fineId: router?.query?.FineId,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        ContcatPerson: "",
        ContactNumber: "",
        Comments: "",
        AppointmentDate: dayjs(),
      }}
      validationSchema={ageBreedCheckAppointmentCancelSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          FineId: router?.query?.FineId,
          AppointmentDate: dayjs(data.AppointmentDate).format("YYYY-MM-DD"),
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}>
      {({ submitForm, isSubmitting, resetForm }) => (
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
                name="ContcatPerson"
                label={t(
                  "form:age_breed_check_appointment_label_ContactPerson"
                )}
                placeholder={t(
                  "form:age_breed_check_appointment_placeholder_ContactPerson"
                )}
                children={undefined}
                submitButton={undefined}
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
                maxLength="15"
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
                    resetForm();
                    dispatch(formModalToggler(false));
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

export default FineAppointmentForm;
