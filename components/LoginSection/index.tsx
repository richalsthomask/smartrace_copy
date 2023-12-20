import * as Yup from "yup";
import Icons from "../Icons";
import Link from "next/link";
import Inputs from "../Inputs";
import Image from "next/image";
import { Formik } from "formik";
import Buttons from "../Buttons";
import FormField from "../FormField";
import axiosInstance from "../../apis";
import { useRouter } from "next/router";
import { Alert, Col, Form, Row } from "antd";
import { useTranslation } from "react-i18next";
import React, { Fragment, useEffect, useState } from "react";
import {
  ForgotPasswordContainer,
  FormContainer,
  LeftBlock,
  LoginSectionStyled,
  RightBlock,
} from "./style";
import { useDispatch } from "react-redux";
import { formModalToggler } from "../../store/slices/commonSlice";
import ForgotPasswordModal from "./ForgotPasswordModal";

function LoginSection() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [isReady, setIsReady] = useState(false);
  const [showUserNotExistError, setShowUserNotExistError] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const loginSchema = Yup.object().shape({
    password: Yup.string()
      .min(6, () => t("validation:login_password_min"))
      .required(() => t("validation:login_password_required")),
    // .max(14, t("validation:login_password_max_char"))
    userName: Yup.string()
      // .email(() => t("validation:login_email_valid"))
      .required(() => t("validation:login_username_required")),
  });

  const submitLogin = async (data: any, { setErrors, setSubmitting }: any) => {
    setShowUserNotExistError(false);
    try {
      const response = await axiosInstance.get("Admin/authenticateUser", {
        params: data,
      });
      if (
        response?.status === 200 &&
        response?.data?.isVersionOK &&
        !response?.data?.isInMaintenence &&
        response?.data?.data &&
        response?.data?.data?.UserStatus === "Active"
      ) {
        if (typeof window !== "undefined") {
          const token = response?.data?.data?.Token;
          const userRoles = response?.data?.data?.UserRoles;
          const userDetails = response?.data?.data?.UserDetails;
          // Save data to sessionStorage
          sessionStorage.setItem("smart_race_admin_access_token", token);
          sessionStorage.setItem(
            "smart_race_admin_roles",
            JSON.stringify(userRoles)
          );
          sessionStorage.setItem(
            "smart_race_admin_details",
            JSON.stringify(userDetails)
          );
          router.replace("/Dashboard");
        }
      } else if (
        response?.status === 200 &&
        !response?.data?.success &&
        response?.data?.isVersionOK &&
        !response?.data?.isInMaintenence &&
        response?.data?.data?.UserStatus === "User Not Exist"
      ) {
        setShowUserNotExistError(true);
      }
    } catch (error: any) {
      if (error?.code === 422) {
        setErrors(error?.data);
      }
    }
    setSubmitting(false);
  };

  return (
    <Fragment>
      {isReady ? (
        <LoginSectionStyled>
          <LeftBlock>
            <Image
              src="https://www.dubaicrc.ae/img/home/dcrc_banner.png"
              width={1300}
              height={90}
              alt={"dcrc-banner"}
            />
          </LeftBlock>
          <RightBlock>
            <FormContainer>
              {showUserNotExistError ? (
                <Alert
                  message={t(`common:user_not_exist_error`)}
                  type="error"
                  showIcon
                  closable
                  style={{ width: "100%", marginBottom: "10px" }}
                />
              ) : null}
              <Formik
                initialValues={{ userName: "", password: "" }}
                validationSchema={loginSchema}
                onSubmit={(data, { setErrors, setSubmitting }) => {
                  submitLogin(data, { setErrors, setSubmitting });
                }}
              >
                {({ isSubmitting, errors, submitForm }) => (
                  <Form layout="vertical" autoComplete="off">
                    <Row gutter={24}>
                      <Col span={24}>
                        <FormField
                          component={Inputs.Input}
                          name="userName"
                          label={t("form:login_label_username")}
                          placeholder={t("form:login_placeholder_username")}
                          children={undefined}
                          submitButton={undefined}
                          prefix={<Icons.SMS />}
                        />
                      </Col>
                      <Col span={24}>
                        <FormField
                          component={Inputs.Password}
                          name="password"
                          type="password"
                          password
                          label={t("form:login_label_password")}
                          placeholder={t("form:login_placeholder_password")}
                          children={undefined}
                          submitButton={undefined}
                          prefix={<Icons.Lock />}
                        />
                      </Col>
                      <Col span={24}>
                        <Buttons.Button
                          fullWidth
                          htmlType="submit"
                          onClick={submitForm}
                          loading={isSubmitting}
                        >
                          {t("form:login_btn_submit")}
                        </Buttons.Button>
                      </Col>
                    </Row>
                  </Form>
                )}
              </Formik>
              <ForgotPasswordContainer>
                <Buttons.Ghost
                  onClick={() => {
                    dispatch(formModalToggler(true));
                  }}
                >
                  <Link href="#" legacyBehavior>
                    <a>{t("form:login_btn_forgot_password")}</a>
                  </Link>
                </Buttons.Ghost>
              </ForgotPasswordContainer>
            </FormContainer>
          </RightBlock>
        </LoginSectionStyled>
      ) : null}
      <ForgotPasswordModal />
    </Fragment>
  );
}

export default LoginSection;
