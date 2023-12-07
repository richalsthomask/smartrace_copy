import { Formik } from "formik";
import React from "react";
import { createUpdateResult } from "../../../store/slices/raceResultSlice";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { Col, Divider, Form, Row, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import dayjs from "dayjs";

function UpdateResultForm({ selectedRaceResult }: { selectedRaceResult: any }) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const createUpdateResultSchema = Yup.object().shape({
    Duration: Yup.string()
      .required(() => t("validation:create_update_result_Duration_required"))
      .nullable(),
    InitialRank: Yup.string()
      .required(() => t("validation:create_update_result_InitialRank_required"))
      .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createUpdateResult(data) as any);
    setSubmitting(false);
    if (createUpdateResult.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:race_result_update_create_result_successfully", {
            type: "Age",
          }),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        InitialRank: selectedRaceResult?.InitialRank
          ? selectedRaceResult?.InitialRank
          : "",
        Duration: "",
      }}
      enableReinitialize={selectedRaceResult}
      validationSchema={createUpdateResultSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        console.log("data", data);
        const payload = {
          ...data,
          Id: selectedRaceResult?.RegistartionDetails?.Id,
          RegistrationId: selectedRaceResult?.RegistrationId || "",
          FinalRank: data?.InitialRank,
          Duration: dayjs(data?.Duration).format("mm:ss:SSS"),
        };
        console.log("payload", payload);
        // return;
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                format="mm:ss:SSS"
                name="Duration"
                component={Inputs.Timepicker}
                label={t(
                  "form:race_result_update_create_result_label_Duration"
                )}
                placeholder={t(
                  "form:race_result_update_create_result_placeholder_Duration"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                name="InitialRank"
                component={Inputs.Input}
                disabled={selectedRaceResult?.InitialRank}
                label={t(
                  "form:race_result_update_create_result_label_InitialRank"
                )}
                placeholder={t(
                  "form:race_result_update_create_result_placeholder_InitialRank"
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

export default UpdateResultForm;
