import React from "react";
import { formModalToggler } from "../../../store/slices/commonSlice";
import Modal from "../../../components/CustomModal";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import { Col, Divider, Form, Row, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import * as Yup from "yup";
import { verifyCamelTransfer } from "../../../store/slices/camelTransferSlice";

function VerifyModal({
  selectedCamelTransferId,
}: {
  selectedCamelTransferId: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalVisible } = useSelector((state: any) => state.common);

  const transferVerificationSchema = Yup.object().shape({
    Comment: Yup.string()
      .required(() => t("validation:camel_transfer_Comment_required"))
      .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(verifyCamelTransfer(data) as any);
    setSubmitting(false);
    if (verifyCamelTransfer.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:camel_transfer_verify_success"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Modal
      title={t("common:transfer_request_verify")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
      }}
      width={600}
      destroyOnClose
      maskClosable={false}
    >
      <p>{t("common:camel_transfer_verify_confirm_text")}</p>
      <Formik
        initialValues={{ Comment: "", Id: selectedCamelTransferId }}
        validationSchema={transferVerificationSchema}
        onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
          saveData(data, setErrors, resetForm, setSubmitting);
        }}
      >
        {({ submitForm, isSubmitting }) => (
          <Form layout="vertical" autoComplete="off">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  component={Inputs.TextArea}
                  name="Comment"
                  label={t("form:camel_transfer_label_Comment")}
                  placeholder={t("form:camel_transfer_placeholder_Comment")}
                  children={undefined}
                  submitButton={undefined}
                />
                <p
                  style={{
                    fontSize: "12px",
                    fontWeight: "400",
                    marginTop: "-15px",
                  }}
                >
                  {t("common:transfer_request_verification_confirm")}
                </p>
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
    </Modal>
  );
}

export default VerifyModal;
