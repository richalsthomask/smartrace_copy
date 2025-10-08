import { Col, Divider, Form, Row, Space, Select as SelectOption } from "antd";
import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import {
  formModalElevenToggler,
  formModalSixToggler,
} from "../../../store/slices/commonSlice";
import {
  publishRejectTransferRequest,
  verifyTransferRequest,
} from "../../../store/slices/transferRequestSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { colors } from "../../../lib/constants";

function TransferRejectForm({
  selectedTransferRequestId,
  fetchData,
}: {
  selectedTransferRequestId: any;
  fetchData: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { verifyRejectReasonListFetchingStatus, verifyRejectReasonList } =
    useSelector((state: any) => state.transferRequest);
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const transferVerificationSchema = Yup.object().shape({
    VerifyRejectRasonId: Yup.number().required(() =>
      t("validation:transfer_request_VerifyRejectRasonId_required")
    ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(
      publishRejectTransferRequest(data) as any
    );
    setSubmitting(false);
    if (publishRejectTransferRequest.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:transfer_request_reject_completed_successfully"),
          type: "success",
        })
      );
      dispatch(formModalElevenToggler(false));
      fetchData();
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        Remarks: "",
        Id: selectedTransferRequestId,
        VerifyRejectRasonId: null,
      }}
      validationSchema={transferVerificationSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        saveData(
          { ...data, Id: selectedTransferRequestId },
          setErrors,
          resetForm,
          setSubmitting
        );
      }}
    >
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  color: colors.BLACK,
                }}
              >
                {localizedStringByCode ||
                  t("common:transfer_request_reject_confirm_text")}
              </p>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="VerifyRejectRasonId"
                // validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={verifyRejectReasonListFetchingStatus === "loading"}
                label={t(
                  "form:transfer_request_verification_label_VerifyRejectRasonId"
                )}
                placeholder={t(
                  "form:transfer_request_verification_placeholder_VerifyRejectRasonId"
                )}
              >
                {verifyRejectReasonList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`events-for-race-list-item-${
                      item?.ReasonId + "-" + item?.ReasonDescription + index
                    }`}
                    value={item?.ReasonId}
                  >
                    {item?.ReasonDescription}
                  </SelectOption.Option>
                ))}
              </FormField>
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
                    dispatch(formModalElevenToggler(false));
                  }}
                >
                  {t("common:button_text_cancel")}
                </Buttons.Button>
                <Buttons.Button onClick={submitForm} loading={isSubmitting}>
                  {t("common:button_text_reject_request")}
                </Buttons.Button>
              </Space>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default TransferRejectForm;
