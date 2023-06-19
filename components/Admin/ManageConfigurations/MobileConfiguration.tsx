import React from "react";
import * as Yup from "yup";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { FormContainer } from "./style";
import FormField from "../../FormField";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import { Checkbox, Col, Divider, Form, Row, Space } from "antd";

function MobileConfiguration() {
  const { t } = useTranslation();

  const mobileConfigurationSchema = Yup.object().shape({
    news_image_repo: Yup.string().required(() =>
      t("validation:mobile_configuration_news_image_repo_required")
    ),
    user_image_repo: Yup.string().required(() =>
      t("validation:mobile_configuration_user_image_repo_required")
    ),
    mobile_reg_freeze_days: Yup.string().required(() =>
      t("validation:mobile_configuration_mobile_reg_freeze_days_required")
    ),
    max_mobile_user_account: Yup.string().required(() =>
      t("validation:mobile_configuration_max_mobile_user_account_required")
    ),
  });

  return (
    <Card
      title={
        <CardTitle
          title={t(
            "common:manage_configurations_right_card_title_mobile_configuration"
          )}
          subTitle={false}
        />
      }
    >
      <FormContainer>
        <Formik
          initialValues={{
            news_image_repo: "",
            send_auto_lab_report: 0,
          }}
          validationSchema={mobileConfigurationSchema}
          onSubmit={(data, { setErrors, setSubmitting }) => {
            console.log("data", data);
          }}
        >
          {({ isSubmitting, errors, submitForm, values, setFieldValue }) => (
            <Form layout="vertical" autoComplete="off">
              <Row gutter={[16, 8]}>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="news_image_repo"
                    label={t("form:mobile_configuration_label_news_image_repo")}
                    placeholder={t(
                      "form:mobile_configuration_placeholder_news_image_repo"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="user_image_repo"
                    label={t("form:mobile_configuration_label_user_image_repo")}
                    placeholder={t(
                      "form:mobile_configuration_placeholder_user_image_repo"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="registration_email_cc"
                    label={t(
                      "form:mobile_configuration_label_registration_email_cc"
                    )}
                    placeholder={t(
                      "form:mobile_configuration_placeholder_registration_email_cc"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="mobile_reg_freeze_days"
                    label={t(
                      "form:mobile_configuration_label_mobile_reg_freeze_days"
                    )}
                    placeholder={t(
                      "form:mobile_configuration_placeholder_mobile_reg_freeze_days"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                  <FormField
                    component={Inputs.Input}
                    name="max_mobile_user_account"
                    label={t(
                      "form:mobile_configuration_label_max_mobile_user_account"
                    )}
                    placeholder={t(
                      "form:mobile_configuration_placeholder_max_mobile_user_account"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                  <Checkbox
                    checked={values?.send_auto_lab_report === 1}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFieldValue("send_auto_lab_report", 1);
                      } else {
                        setFieldValue("send_auto_lab_report", 0);
                      }
                    }}
                  >
                    {t("form:mobile_configuration_label_send_auto_lab_report")}
                  </Checkbox>
                </Col>
              </Row>
              <Divider />
              <Row justify="end">
                <Col>
                  <Space>
                    <Buttons.Button filled={false}>
                      {t("common:button_text_cancel")}
                    </Buttons.Button>
                    <Buttons.Button onClick={submitForm}>
                      {t("common:button_text_next")}
                    </Buttons.Button>
                  </Space>
                </Col>
              </Row>
            </Form>
          )}
        </Formik>
      </FormContainer>
    </Card>
  );
}

export default MobileConfiguration;
