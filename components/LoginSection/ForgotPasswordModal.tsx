import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { formModalToggler } from "../../store/slices/commonSlice";
import { Formik } from "formik";
import { Alert, Col, Divider, Form, Row, Space } from "antd";
import Modal from "../../components/CustomModal";
import FormField from "../FormField";
import Inputs from "../Inputs";
import Buttons from "../Buttons";
import axiosInstance from "../../apis";
import * as Yup from "yup";
import { createNotification } from "../../store/slices/toastNotificationSlice";

function ForgotPasswordModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  const [showUserNotExistError, setShowUserNotExistError] = useState(false);
  const [errorMessageFromServer, setErrorMessageFromServer] =
    useState<any>(null);

  const forgotPasswordSchema = Yup.object().shape({
    userEmail: Yup.string()
      .email(() => t("validation:login_email_valid"))
      .required(() => t("validation:participant_Email_required")),
    userName: Yup.string().required(() =>
      t("validation:login_username_required")
    ),
  });

  const submitForgotPassword = async (
    data: any,
    { setErrors, setSubmitting }: any
  ) => {
    setShowUserNotExistError(false);
    setErrorMessageFromServer(null);
    try {
      const response = await axiosInstance.get(
        "Admin/forgotPassword?userName=" +
          data.userName +
          "&userEmail=" +
          data.userEmail
      );
      if (
        response?.status === 200 &&
        response?.data?.isVersionOK &&
        !response?.data?.isInMaintenence &&
        response?.data?.data &&
        response?.data?.success
      ) {
        if (typeof window !== "undefined") {
          dispatch(formModalToggler(false));
          dispatch(
            createNotification({
              message: t("common:forgot_password_success"),
              type: "success",
            })
          );
        }
      } else if (
        response?.status === 200 &&
        !response?.data?.success &&
        response?.data?.isVersionOK &&
        !response?.data?.isInMaintenence
      ) {
        setShowUserNotExistError(true);
        setErrorMessageFromServer(response?.data?.message);
      }
    } catch (error: any) {
      if (error?.code === 422) {
        setErrors(error?.data);
      }
    }
    setSubmitting(false);
  };

  return (
    <Modal
      title={t("common:forgot_password_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={600}
      destroyOnClose={true}
      maskClosable={false}
    >
      <Formik
        initialValues={{
          userName: "",
          userEmail: "",
        }}
        validationSchema={forgotPasswordSchema}
        onSubmit={(data, { setErrors, setSubmitting }) => {
          submitForgotPassword(data, { setErrors, setSubmitting });
        }}
      >
        {({ submitForm, resetForm, isSubmitting, values }) => (
          <Form layout="vertical" autoComplete="off">
            <p style={{ marginBottom: "25px" }}>
              {t("common:forgot_password_content")}
            </p>
            {showUserNotExistError ? (
              <Alert
                message={errorMessageFromServer}
                type="error"
                showIcon
                closable
                style={{ width: "100%", marginBottom: "10px" }}
              />
            ) : null}
            <Row gutter={[16, 0]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  component={Inputs.Input}
                  name="userName"
                  label={t("username")}
                  placeholder={t("placeholder_username")}
                  children={undefined}
                  submitButton={undefined}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  component={Inputs.Input}
                  name="userEmail"
                  label={t("common:forgot_password_label_username")}
                  placeholder={t("common:forgot_password_placeholder_username")}
                  children={undefined}
                  submitButton={undefined}
                />
              </Col>
            </Row>
            {/* <Divider /> */}
            <Row justify="end" style={{ marginTop: "15px" }}>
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
                    {t("common:button_text_submit")}
                  </Buttons.Button>
                </Space>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
    </Modal>
  );
}

export default ForgotPasswordModal;
