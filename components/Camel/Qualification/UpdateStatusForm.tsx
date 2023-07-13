import { Col, Divider, Form, Row, Space } from "antd";
import { Formik } from "formik";
import moment from "moment";
import React from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useTranslation } from "react-i18next";
import Buttons from "../../Buttons";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import _ from "lodash";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { bulkQualificationStatusUpdate } from "../../../store/slices/qualificationSlice";

function UpdateStatusForm({ selectedRowKeys }: { selectedRowKeys: any[] }) {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const updateStatusSchema = Yup.object().shape({
    periodFrom: Yup.string().required(() =>
      t("validation:qualification_update_status_periodFrom_required")
    ),
    periodTo: Yup.string()
      .required(() =>
        t("validation:qualification_update_status_periodTo_required")
      )
      .test(
        "is-after-periodFrom",
        () =>
          t("validation:qualification_update_status_periodTo_after_periodFrom"),
        function (value) {
          const { periodFrom } = this.parent;
          return moment(value).isAfter(moment(periodFrom));
        }
      ),
  });

  const updateStatus = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(
      bulkQualificationStatusUpdate(data) as any
    );
    setSubmitting(false);
    if (bulkQualificationStatusUpdate.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:qualification_bulk_status_update_successfully"),
          type: "success",
        })
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        periodFrom: null,
        periodTo: null,
      }}
      validationSchema={updateStatusSchema}
      onSubmit={(data, { setErrors, setSubmitting, resetForm }) => {
        console.log("data update", data);
        const payload = {
          periodFrom: moment(data?.periodFrom).format("DD/MM/YYYY"),
          periodTo: moment(data?.periodTo).format("DD/MM/YYYY"),
          //   Ids: _.join(selectedRowKeys, ","),
        };
        console.log("payload", payload);
        updateStatus(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ isSubmitting, errors, submitForm, values, setFieldValue }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                format="DD/MM/YYYY"
                name="periodFrom"
                component={Inputs.Datepicker}
                label={t("form:qualification_update_status_label_periodFrom")}
                placeholder={t(
                  "form:qualification_update_status_placeholder_periodFrom"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                format="DD/MM/YYYY"
                name="periodTo"
                component={Inputs.Datepicker}
                label={t("form:qualification_update_status_label_periodTo")}
                placeholder={t(
                  "form:qualification_update_status_placeholder_periodTo"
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

export default UpdateStatusForm;
