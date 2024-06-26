import { Col, Divider, Form, Row, Space } from "antd";
import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { formModalSixToggler } from "../../../store/slices/commonSlice";
import { verifyTransferRequest } from "../../../store/slices/transferRequestSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { colors } from "../../../lib/constants";
import _ from "lodash";

function TransferVerifyForm({
  selectedTransferRequestId,
}: {
  selectedTransferRequestId: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { transferRequests } = useSelector(
    (state: any) => state.transferRequest
  );
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const transferVerificationSchema = Yup.object().shape({
    Remarks: Yup.string()
      .required(() => t("validation:transfer_request_Remarks_required"))
      .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(verifyTransferRequest(data) as any);
    setSubmitting(false);
    if (verifyTransferRequest.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:transfer_request_verification_completed_successfully"
          ),
          type: "success",
        })
      );
      dispatch(formModalSixToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };
  console.log(
    "dsfguisdsdg",
    _.find(
      transferRequests,
      (transferReq) => transferReq?.Id == selectedTransferRequestId
    )
  );
  return (
    <Formik
      initialValues={{
        Remarks: "",
        Id: selectedTransferRequestId,
        RequestStatus: _.find(
          transferRequests,
          (transferReq) => transferReq?.Id == selectedTransferRequestId
        )?.RequestStatus,
      }}
      validationSchema={transferVerificationSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        saveData(
          {
            ...data,
            Id: selectedTransferRequestId,
            RequestStatus: _.find(
              transferRequests,
              (transferReq) => transferReq?.Id == selectedTransferRequestId
            )?.RequestStatus,
          },
          setErrors,
          resetForm,
          setSubmitting
        );
      }}>
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  color: colors.BLACK,
                }}>
                {localizedStringByCode ||
                  t("common:transfer_request_verification_confirm")}
              </p>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="Remarks"
                label={t("form:transfer_request_verification_label_Remarks")}
                placeholder={t(
                  "form:transfer_request_verification_placeholder_Remarks"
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
                    dispatch(formModalSixToggler(false));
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

export default TransferVerifyForm;
