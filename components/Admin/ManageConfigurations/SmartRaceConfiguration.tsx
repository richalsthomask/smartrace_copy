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

function SmartRaceConfiguration() {
  const { t } = useTranslation();

  const smartRaceConfigurationSchema = Yup.object().shape({
    photo_repo: Yup.string().required(() =>
      t("validation:smart_race_configuration_photo_repo_required")
    ),
    reg_email_cc: Yup.string()
      .required(() =>
        t("validation:smart_race_configuration_reg_email_cc_required")
      )
      .email(() =>
        t("validation:smart_race_configuration_reg_email_cc_valid_email")
      ),
    news_image_repo: Yup.string().required(() =>
      t("validation:smart_race_configuration_news_image_repo_required")
    ),
  });

  return (
    <Card
      title={
        <CardTitle
          title={t(
            "common:manage_configurations_right_card_title_smart_race_configuration"
          )}
          subTitle={false}
        />
      }
    >
      <FormContainer>
        <Formik
          initialValues={{
            photo_repo: "",
            reg_email_cc: "",
            news_image_repo: "",
            web_reg_freeze_days: "",
            document_repo: "",
            reg_search_days: "",
            result_processing_start_date: "",
            bank_transfer_email_to: "",
            send_message_for_cash_payment: 0,
            send_message_for_bank_transfer: 0,
            send_message_for_cheque_payment: 0,
          }}
          validationSchema={smartRaceConfigurationSchema}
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
                    name="photo_repo"
                    label={t("form:smart_race_configuration_label_photo_repo")}
                    placeholder={t(
                      "form:smart_race_configuration_placeholder_photo_repo"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="reg_email_cc"
                    label={t(
                      "form:smart_race_configuration_label_reg_email_cc"
                    )}
                    placeholder={t(
                      "form:smart_race_configuration_placeholder_reg_email_cc"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="news_image_repo"
                    label={t(
                      "form:smart_race_configuration_label_news_image_repo"
                    )}
                    placeholder={t(
                      "form:smart_race_configuration_placeholder_news_image_repo"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="web_reg_freeze_days"
                    label={t(
                      "form:smart_race_configuration_label_web_reg_freeze_days"
                    )}
                    placeholder={t(
                      "form:smart_race_configuration_placeholder_web_reg_freeze_days"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="document_repo"
                    label={t(
                      "form:smart_race_configuration_label_document_repo"
                    )}
                    placeholder={t(
                      "form:smart_race_configuration_placeholder_document_repo"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="reg_search_days"
                    label={t(
                      "form:smart_race_configuration_label_reg_search_days"
                    )}
                    placeholder={t(
                      "form:smart_race_configuration_placeholder_reg_search_days"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="result_processing_start_date"
                    label={t(
                      "form:smart_race_configuration_label_result_processing_start_date"
                    )}
                    placeholder={t(
                      "form:smart_race_configuration_placeholder_result_processing_start_date"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="bank_transfer_email_to"
                    label={t(
                      "form:smart_race_configuration_label_bank_transfer_email_to"
                    )}
                    placeholder={t(
                      "form:smart_race_configuration_placeholder_bank_transfer_email_to"
                    )}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={8} xl={8} xxl={8}>
                  <Checkbox
                    checked={values?.send_message_for_cash_payment === 1}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFieldValue("send_message_for_cash_payment", 1);
                      } else {
                        setFieldValue("send_message_for_cash_payment", 0);
                      }
                    }}
                  >
                    {t(
                      "form:smart_race_configuration_label_send_message_for_cash_payment"
                    )}
                  </Checkbox>
                </Col>
                <Col xs={24} sm={24} md={24} lg={8} xl={8} xxl={8}>
                  <Checkbox
                    checked={values?.send_message_for_bank_transfer === 1}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFieldValue("send_message_for_bank_transfer", 1);
                      } else {
                        setFieldValue("send_message_for_bank_transfer", 0);
                      }
                    }}
                  >
                    {t(
                      "form:smart_race_configuration_label_send_message_for_bank_transfer"
                    )}
                  </Checkbox>
                </Col>
                <Col xs={24} sm={24} md={24} lg={8} xl={8} xxl={8}>
                  <Checkbox
                    checked={values?.send_message_for_cheque_payment === 1}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFieldValue("send_message_for_cheque_payment", 1);
                      } else {
                        setFieldValue("send_message_for_cheque_payment", 0);
                      }
                    }}
                  >
                    {t(
                      "form:smart_race_configuration_label_send_message_for_cheque_payment"
                    )}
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

export default SmartRaceConfiguration;
