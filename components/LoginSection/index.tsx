import * as Yup from "yup";
import Icons from "../Icons";
import Link from "next/link";
import Inputs from "../Inputs";
import Image from "next/image";
import { Formik } from "formik";
import Buttons from "../Buttons";
import FormField from "../FormField";
import { Col, Form, Row } from "antd";
import { useTranslation } from "react-i18next";
import React, { useEffect, useState } from "react";
import {
  ForgotPasswordContainer,
  FormContainer,
  LeftBlock,
  LoginSectionStyled,
  RightBlock,
} from "./style";
import axiosInstance from "../../apis";
import { useRouter } from "next/router";

function LoginSection() {
  const router = useRouter();
  const { t } = useTranslation();

  const [isReady, setIsReady] = useState(false);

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
    try {
      const response = await axiosInstance.get("Admin/authenticateUser", {
        params: data,
      });
      console.log("response", response);
      if (
        response?.status === 200
        //  &&
        // response?.data?.code === 200 &&
        // response?.data?.data
      ) {
        if (typeof window !== "undefined") {
          const userRoles = response?.data?.UserRoles;
          // Save data to sessionStorage
          sessionStorage.setItem(
            "smart_race_admin_roles",
            JSON.stringify(userRoles)
          );
          router.replace("/Dashboard");
        }
      }
    } catch (error: any) {
      console.log("erro", error);
      if (error?.code === 401) {
      }
      if (error?.code === 422) {
        setErrors(error?.data);
      }
    }
    setSubmitting(false);
  };

  return isReady ? (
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
          <Formik
            initialValues={{ userName: "", password: "" }}
            validationSchema={loginSchema}
            onSubmit={(data, { setErrors, setSubmitting }) => {
              console.log("data", data);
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
            <Link href="#" legacyBehavior>
              <a>{t("form:login_btn_forgot_password")}</a>
            </Link>
          </ForgotPasswordContainer>
        </FormContainer>
      </RightBlock>
    </LoginSectionStyled>
  ) : null;
}

export default LoginSection;
