import React, { useEffect } from "react";
import Card from "../../../CustomCard";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import CardTitle from "../../../CustomCard/CardTitle";
import {
  DetailItem,
  DetailLabel,
  DetailValue,
  FormContainer,
} from "../../style";
import { FormLoader } from "../../../Loaders";
import { Formik } from "formik";
import {
  Checkbox,
  Col,
  Divider,
  Form,
  Row,
  Select as SelectOption,
  Space,
} from "antd";
import ReadOnlyTextField from "../../../ReadOnlyTextField";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";
import moment from "moment";
import { StyledCheckbox } from "../../../Camel/AgeCheck/style";
import { colors } from "../../../../lib/constants";
import FormField from "../../../FormField";
import Inputs from "../../../Inputs";
import { getTestResult } from "../../../../store/slices/commonSlice";
import Buttons from "../../../Buttons";
import { updatePreTestDetails } from "../../../../store/slices/preTestResultSlice";

function DetailsSection() {
  const { locale, back } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTestResult({}) as any);
  }, [dispatch]);

  const { preTestDetails, preTestDetailsStatus } = useSelector(
    (state: any) => state.preTestResult
  );
  const { testResultList, testResultListStatus } = useSelector(
    (state: any) => state.common
  );

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updatePreTestDetails(data) as any);
    setSubmitting(false);
    if (updatePreTestDetails.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:lab_test_updated_successfully"),
          type: "success",
        })
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:pre_test_update_card_title", {
            testNumber: preTestDetails?.TestNumber,
          })}
          subTitle={false}
        />
      }>
      <FormContainer>
        {preTestDetailsStatus === "loading" ? (
          <FormLoader />
        ) : (
          <Formik
            initialValues={{
              BloodSampleCollected: preTestDetails?.BloodSampleCollected
                ? "True"
                : "False",
              UrineSampleCollected: preTestDetails?.UrineSampleCollected
                ? "True"
                : "False",
              BloodTestComment: preTestDetails?.BloodTestComment
                ? preTestDetails?.BloodTestComment
                : "",
              UrineTestComment: preTestDetails?.UrineTestComment
                ? preTestDetails?.UrineTestComment
                : "",
              BloodTestResult:
                preTestDetails?.BloodTestResult > 0
                  ? preTestDetails?.BloodTestResult
                  : preTestDetails?.BloodTestResult == 0
                  ? 0
                  : null,
              UrineTestResult:
                preTestDetails?.UrineTestResult > 0
                  ? preTestDetails?.UrineTestResult
                  : preTestDetails?.UrineTestResult == 0
                  ? 0
                  : null,
            }}
            enableReinitialize
            onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
              const payload = {
                ...data,
                Id: preTestDetails?.Id,
              };
              saveData(payload, setErrors, resetForm, setSubmitting);
            }}>
            {({ submitForm, values, isSubmitting, setFieldValue }) => (
              <Form layout="vertical" autoComplete="off">
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_EventName")}
                      value={
                        locale === "ar"
                          ? preTestDetails?.RegistartionDetails?.Event
                              ?.EventsNameA
                          : preTestDetails?.RegistartionDetails?.Event
                              ?.EventsNameE
                      }
                    />
                  </Col>
                </Row>
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_RaceName")}
                      value={
                        preTestDetails?.RegistartionDetails?.Races
                          ?.RaceDisplayName
                      }
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_RoundName")}
                      value={
                        locale === "ar"
                          ? preTestDetails?.RegistartionDetails?.Round
                              ?.RoundNameA
                          : preTestDetails?.RegistartionDetails?.Round
                              ?.RoundNameE
                      }
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_SerialNumber")}
                      value={preTestDetails?.SerialNumber || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_TestNumber")}
                      value={preTestDetails?.TestNumber || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_DcrcNumber")}
                      value={preTestDetails?.DcrcNumber || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_SmapleCollectedBy")}
                      value={preTestDetails?.SmapleCollectedBy || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_SampleCollcetdTime")}
                      value={
                        preTestDetails?.SampleCollcetdTime
                          ? moment(preTestDetails?.SampleCollcetdTime).format(
                              "DD/MM/YYYY HH:mm"
                            )
                          : "-"
                      }
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_SampleSerialNumber")}
                      value={preTestDetails?.SampleSerialNumber}
                    />
                  </Col>
                </Row>
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_BloodSampleCollected")}
                      </DetailLabel>
                      <DetailValue>
                        <StyledCheckbox
                          style={{
                            margin: 0,
                          }}>
                          <Checkbox
                            checked={values?.BloodSampleCollected === "True"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("BloodSampleCollected", "True");
                              } else {
                                setFieldValue("BloodSampleCollected", "False");
                              }
                            }}></Checkbox>
                        </StyledCheckbox>
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_UrineSampleCollected")}
                      </DetailLabel>
                      <DetailValue>
                        <StyledCheckbox
                          style={{
                            margin: 0,
                          }}>
                          <Checkbox
                            checked={values?.UrineSampleCollected === "True"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("UrineSampleCollected", "True");
                              } else {
                                setFieldValue("UrineSampleCollected", "False");
                              }
                            }}></Checkbox>
                        </StyledCheckbox>
                      </DetailValue>
                    </DetailItem>
                  </Col>
                </Row>
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_BloodTestedBy")}
                      value={preTestDetails?.BloodTestedBy || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_UrineTestedBy")}
                      value={preTestDetails?.UrineTestedBy || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_BloodTestedTime")}
                      value={
                        preTestDetails?.BloodTestedTime
                          ? moment(preTestDetails?.BloodTestedTime).format(
                              "DD/MM/YYYY HH:mm"
                            )
                          : "-"
                      }
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_UrineTestedTime")}
                      value={
                        preTestDetails?.UrineTestedTime
                          ? moment(preTestDetails?.UrineTestedTime).format(
                              "DD/MM/YYYY HH:mm"
                            )
                          : "-"
                      }
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_BloodSubstance")}
                      value={preTestDetails?.BloodSubstance || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_UrineSubstance")}
                      value={preTestDetails?.UrineSubstance || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t(
                        "form:lab_test_update_label_SampleCollectionRemarks"
                      )}
                      value={preTestDetails?.SampleCollectionRemarks || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("form:lab_test_update_label_ContactNumber")}
                      value={
                        preTestDetails?.ContactNumber ? (
                          <p style={{ margin: 0 }}>
                            {preTestDetails?.ContactNumber}
                            {preTestDetails?.RegistartionDetails?.Participants
                              ?.ADMobileNumber ? (
                              <span
                                style={{
                                  fontWeight: "bold",
                                  color: colors.RED,
                                }}>
                                {" / "}
                                {t(
                                  "form:lab_test_update_label_ADContactNumber"
                                )}
                                {" : "}
                                {
                                  preTestDetails?.RegistartionDetails
                                    ?.Participants?.ADMobileNumber
                                }
                              </span>
                            ) : (
                              <span
                                style={{
                                  fontWeight: "bold",
                                  color: colors.RED,
                                }}>
                                {" / "}
                                {t(
                                  "form:lab_test_update_label_ADContactNumber"
                                )}
                                {" : "}
                                {
                                  preTestDetails?.RaceResult
                                    ?.RegistartionDetails?.Participants
                                    ?.MobileNumber
                                }
                              </span>
                            )}
                          </p>
                        ) : (
                          "-"
                        )
                      }
                    />
                  </Col>
                </Row>
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      component={Inputs.TextArea}
                      name="BloodTestComment"
                      label={t("form:lab_test_update_label_BloodTestComment")}
                      placeholder={t(
                        "form:lab_test_update_placeholder_BloodTestComment"
                      )}
                      children={undefined}
                      submitButton={undefined}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      component={Inputs.TextArea}
                      name="UrineTestComment"
                      label={t("form:lab_test_update_label_UrineTestComment")}
                      placeholder={t(
                        "form:lab_test_update_placeholder_UrineTestComment"
                      )}
                      children={undefined}
                      submitButton={undefined}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      showSearch
                      name="BloodTestResult"
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      loading={testResultListStatus === "loading"}
                      label={t("form:lab_test_update_label_BloodTestResult")}
                      placeholder={t(
                        "form:lab_test_update_placeholder_BloodTestResult"
                      )}>
                      {testResultList?.map((item: any, index: any) => (
                        <SelectOption.Option
                          key={`test-result-list-item-${
                            item?.id + "-" + item?.name + index
                          }`}
                          value={item?.id}>
                          {item?.name}
                        </SelectOption.Option>
                      ))}
                    </FormField>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      showSearch
                      name="UrineTestResult"
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      loading={testResultListStatus === "loading"}
                      label={t("form:lab_test_update_label_UrineTestResult")}
                      placeholder={t(
                        "form:lab_test_update_placeholder_UrineTestResult"
                      )}>
                      {testResultList?.map((item: any, index: any) => (
                        <SelectOption.Option
                          key={`test-result-list-item-${
                            item?.id + "-" + item?.name + index
                          }`}
                          value={item?.id}>
                          {item?.name}
                        </SelectOption.Option>
                      ))}
                    </FormField>
                  </Col>
                </Row>
                <Divider />
                <Row justify="end">
                  <Col>
                    <Space>
                      <Buttons.Button
                        filled={false}
                        onClick={() => {
                          back();
                        }}>
                        {t("common:button_text_cancel")}
                      </Buttons.Button>
                      <Buttons.Button
                        onClick={submitForm}
                        loading={isSubmitting}>
                        {t("common:button_text_save")}
                      </Buttons.Button>
                    </Space>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        )}
      </FormContainer>
    </Card>
  );
}

export default DetailsSection;
