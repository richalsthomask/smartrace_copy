import {
  Col,
  Divider,
  Form,
  Row,
  Select as SelectOption,
  Skeleton,
  Space,
} from "antd";
import { Formik } from "formik";
import React, { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import {
  getTransferConfigByType,
  getTransferDocumentList,
  updateTransferConfig,
} from "../../../store/slices/transferRequestSlice";
import _ from "lodash";
import Buttons from "../../Buttons";
import { formModalSevenToggler } from "../../../store/slices/commonSlice";
import { removeZeroAfterDecimal } from "../../../lib/utils";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { useRouter } from "next/router";

function TransferRequestConfigurationForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  const { transferRequestTypes, transferRequestTypeStatus } = useSelector(
    (state: any) => state.common
  );
  const {
    transferConfig,
    transferConfigFetchingStatus,
    transferDocumentList,
    transferDocumentListStatus,
  } = useSelector((state: any) => state.transferRequest);

  const updateData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateTransferConfig(data) as any);
    setSubmitting(false);
    if (updateTransferConfig.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:transfer_request_configuration_updated_successfully"
          ),
          type: "success",
        })
      );
      dispatch(formModalSevenToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Fragment>
      <Formik
        initialValues={{
          transferType: null,
        }}
        onSubmit={(data) => {
          dispatch(
            getTransferConfigByType({
              transferType: data?.transferType,
            }) as any
          );
          dispatch(getTransferDocumentList({}) as any);
        }}
      >
        {({ submitForm, resetForm, setFieldValue, values }) => (
          <Form layout="vertical" autoComplete="off">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  showSearch
                  isSearchable
                  onSelect={submitForm}
                  name="transferType"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  loading={transferRequestTypeStatus === "loading"}
                  label={t(
                    "form:transfer_request_configuration_label_requestType"
                  )}
                  placeholder={t(
                    "form:transfer_request_configuration_placeholder_requestType"
                  )}
                >
                  {transferRequestTypes?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`transfer-request-type-list-item-${
                        item?.id + "-" + index
                      }`}
                      value={item?.id}
                    >
                      {router.locale === "en"
                        ? item?.englishName
                        : item?.arabicName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
      {transferConfigFetchingStatus === "loading" ? (
        <Skeleton active paragraph />
      ) : transferConfig ? (
        <Formik
          initialValues={{
            ConfigurationId: transferConfig
              ? transferConfig?.ConfigurationId
              : "",
            TransferRequestType: transferConfig
              ? transferConfig?.TransferRequestType
              : "",
            DocumentList: transferConfig
              ? _.split(transferConfig?.DocumentList, ";").map((id) =>
                  parseInt(id)
                )
              : [],
            TransferFees: transferConfig
              ? removeZeroAfterDecimal(transferConfig?.TransferFees)
              : "",
          }}
          enableReinitialize
          onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
            const payload = {
              ...data,
              DocumentList: _.join(data?.DocumentList, ";"),
            };
            updateData(payload, setErrors, resetForm, setSubmitting);
          }}
        >
          {({ submitForm, isSubmitting, setFieldValue, values }) => (
            <Form layout="vertical" autoComplete="off">
              <Row gutter={[16, 8]}>
                <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                  <div
                    style={{
                      marginBottom: "20px",
                    }}
                  >
                    {transferDocumentListStatus === "loading" ? null : (
                      <p style={{ marginBottom: "10px" }}>
                        {t(
                          "form:transfer_request_configuration_label_select_documents"
                        )}
                      </p>
                    )}
                    {transferDocumentListStatus === "loading" ? (
                      <Row gutter={[16, 8]}>
                        {_.times(6, (index) => (
                          <Col span={4}>
                            <Skeleton.Button active block />
                          </Col>
                        ))}
                      </Row>
                    ) : (
                      <Row gutter={[16, 8]}>
                        {_.map(transferDocumentList, (document, index) => (
                          <Col span={8}>
                            <Buttons.Button
                              fullWidth
                              style={{
                                width: "100%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                              filled={_.includes(
                                values?.DocumentList,
                                document?.id
                              )}
                              onClick={() => {
                                if (
                                  _.includes(values?.DocumentList, document?.id)
                                ) {
                                  const temp = [...values?.DocumentList];
                                  _.remove(
                                    temp,
                                    (item) => item == document?.id
                                  );
                                  setFieldValue("DocumentList", temp);
                                } else {
                                  setFieldValue("DocumentList", [
                                    ...values?.DocumentList,
                                    document?.id,
                                  ]);
                                }
                              }}
                            >
                              {document?.name}
                            </Buttons.Button>
                          </Col>
                        ))}
                      </Row>
                    )}
                  </div>
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                  <FormField
                    component={Inputs.Input}
                    name="TransferFees"
                    label={t(
                      "form:transfer_request_verification_label_TransferFees"
                    )}
                    placeholder={t(
                      "form:transfer_request_verification_placeholder_TransferFees"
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
                        dispatch(formModalSevenToggler(false));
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
      ) : null}
    </Fragment>
  );
}

export default TransferRequestConfigurationForm;
