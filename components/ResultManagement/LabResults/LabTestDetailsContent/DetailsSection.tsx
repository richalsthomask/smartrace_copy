import {
  Checkbox,
  Col,
  Divider,
  Form,
  Row,
  Select as SelectOption,
  Space,
} from "antd";
import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { updateLabTestDetails } from "../../../../store/slices/labResultSlice";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";
import {
  DetailItem,
  DetailLabel,
  DetailValue,
  FormContainer,
} from "../../style";
import { useRouter } from "next/router";
import moment from "moment";
import { StyledCheckbox } from "../../../Camel/AgeCheck/style";
import FormField from "../../../FormField";
import Inputs from "../../../Inputs";
import Buttons from "../../../Buttons";
import Card from "../../../../components/CustomCard";
import CardTitle from "../../../CustomCard/CardTitle";
import { FormLoader } from "../../../Loaders";

function DetailsSection() {
  const { locale, back } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { labTestDetails, labTestDetailsStatus } = useSelector(
    (state: any) => state.labResult
  );

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateLabTestDetails(data) as any);
    setSubmitting(false);
    if (updateLabTestDetails.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:lab_test_updated_successfully"),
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
          title={t("common:lab_test_update_card_title", {
            testNumber: labTestDetails?.TestNumber,
          })}
          subTitle={false}
        />
      }
    >
      <FormContainer>
        {labTestDetailsStatus === "loading" ? (
          <FormLoader />
        ) : (
          <Formik
            initialValues={{
              BloodSampleCollected: labTestDetails?.BloodSampleCollected
                ? "True"
                : "False",
              UrineSampleCollected: labTestDetails?.UrineSampleCollected
                ? "True"
                : "False",
              BloodTestComment: labTestDetails?.BloodTestComment
                ? labTestDetails?.BloodTestComment
                : "",
              UrineTestComment: labTestDetails?.UrineTestComment
                ? labTestDetails?.UrineTestComment
                : "",
              BloodTestResult: labTestDetails?.BloodTestResult
                ? labTestDetails?.BloodTestResult
                : null,
              UrineTestResult: labTestDetails?.UrineTestResult
                ? labTestDetails?.UrineTestResult
                : null,
            }}
            enableReinitialize
            onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
              const payload = {
                ...data,
                Id: labTestDetails?.Id,
              };
              console.log("payload", payload);
              saveData(payload, setErrors, resetForm, setSubmitting);
            }}
          >
            {({ submitForm, values, isSubmitting, setFieldValue }) => (
              <Form layout="vertical" autoComplete="off">
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_EventName")}
                      </DetailLabel>
                      <DetailValue>
                        {locale === "ar"
                          ? labTestDetails?.RaceResult?.RegistartionDetails
                              ?.Event?.EventsNameA
                          : labTestDetails?.RaceResult?.RegistartionDetails
                              ?.Event?.EventsNameE}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_RaceName")}
                      </DetailLabel>
                      <DetailValue>
                        {
                          labTestDetails?.RaceResult?.RegistartionDetails?.Races
                            ?.RaceDisplayName
                        }
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_RoundName")}
                      </DetailLabel>
                      <DetailValue>
                        {locale === "ar"
                          ? labTestDetails?.RaceResult?.RegistartionDetails
                              ?.Round?.RoundNameA
                          : labTestDetails?.RaceResult?.RegistartionDetails
                              ?.Round?.RoundNameE}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_SerialNumber")}
                      </DetailLabel>
                      <DetailValue>{labTestDetails?.SerialNumber}</DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_TestNumber")}
                      </DetailLabel>
                      <DetailValue>{labTestDetails?.TestNumber}</DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_DcrcNumber")}
                      </DetailLabel>
                      <DetailValue>{labTestDetails?.DcrcNumber}</DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_SmapleCollectedBy")}
                      </DetailLabel>
                      <DetailValue>
                        {labTestDetails?.SmapleCollectedBy}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_SampleCollcetdTime")}
                      </DetailLabel>
                      <DetailValue>
                        {labTestDetails?.SampleCollcetdTime
                          ? moment(labTestDetails?.SampleCollcetdTime).format(
                              "DD/MM/YYYY HH:mm"
                            )
                          : "-"}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_SampleSerialNumber")}
                      </DetailLabel>
                      <DetailValue>
                        {labTestDetails?.SampleSerialNumber}
                      </DetailValue>
                    </DetailItem>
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
                          }}
                        >
                          <Checkbox
                            checked={values?.BloodSampleCollected === "True"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("BloodSampleCollected", "True");
                              } else {
                                setFieldValue("BloodSampleCollected", "False");
                              }
                            }}
                          ></Checkbox>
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
                          }}
                        >
                          <Checkbox
                            checked={values?.UrineSampleCollected === "True"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("UrineSampleCollected", "True");
                              } else {
                                setFieldValue("UrineSampleCollected", "False");
                              }
                            }}
                          ></Checkbox>
                        </StyledCheckbox>
                      </DetailValue>
                    </DetailItem>
                  </Col>
                </Row>
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_BloodTestedBy")}
                      </DetailLabel>
                      <DetailValue>{labTestDetails?.BloodTestedBy}</DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_UrineTestedBy")}
                      </DetailLabel>
                      <DetailValue>{labTestDetails?.UrineTestedBy}</DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_BloodTestedTime")}
                      </DetailLabel>
                      <DetailValue>
                        {labTestDetails?.BloodTestedTime
                          ? moment(labTestDetails?.BloodTestedTime).format(
                              "DD/MM/YYYY HH:mm"
                            )
                          : "-"}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_UrineTestedTime")}
                      </DetailLabel>
                      <DetailValue>
                        {labTestDetails?.UrineTestedTime
                          ? moment(labTestDetails?.UrineTestedTime).format(
                              "DD/MM/YYYY HH:mm"
                            )
                          : "-"}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_BloodSubstance")}
                      </DetailLabel>
                      <DetailValue>
                        {labTestDetails?.BloodSubstance}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_UrineSubstance")}
                      </DetailLabel>
                      <DetailValue>
                        {labTestDetails?.UrineSubstance}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t(
                          "form:lab_test_update_label_SampleCollectionRemarks"
                        )}
                      </DetailLabel>
                      <DetailValue>
                        {labTestDetails?.SampleCollectionRemarks}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_ContactNumber")}
                      </DetailLabel>
                      <DetailValue>{labTestDetails?.ContactNumber}</DetailValue>
                    </DetailItem>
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
                      label={t("form:lab_test_update_label_BloodTestResult")}
                      placeholder={t(
                        "form:lab_test_update_placeholder_BloodTestResult"
                      )}
                    >
                      <SelectOption.Option value={0}>
                        {t(
                          "form:lab_result_update_blood_test_label_not_required_result"
                        )}
                      </SelectOption.Option>
                      <SelectOption.Option value={1}>
                        {t(
                          "form:lab_result_update_blood_test_label_pending_result"
                        )}
                      </SelectOption.Option>
                      <SelectOption.Option value={2}>
                        {t(
                          "form:lab_result_update_blood_test_label_passed_result"
                        )}
                      </SelectOption.Option>
                      <SelectOption.Option value={3}>
                        {t(
                          "form:lab_result_update_blood_test_label_failed_result"
                        )}
                      </SelectOption.Option>
                    </FormField>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      showSearch
                      name="UrineTestResult"
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      label={t("form:lab_test_update_label_UrineTestResult")}
                      placeholder={t(
                        "form:lab_test_update_placeholder_UrineTestResult"
                      )}
                    >
                      <SelectOption.Option value={0}>
                        {t(
                          "form:lab_result_update_blood_test_label_not_required_result"
                        )}
                      </SelectOption.Option>
                      <SelectOption.Option value={1}>
                        {t(
                          "form:lab_result_update_blood_test_label_pending_result"
                        )}
                      </SelectOption.Option>
                      <SelectOption.Option value={2}>
                        {t(
                          "form:lab_result_update_blood_test_label_passed_result"
                        )}
                      </SelectOption.Option>
                      <SelectOption.Option value={3}>
                        {t(
                          "form:lab_result_update_blood_test_label_failed_result"
                        )}
                      </SelectOption.Option>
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
                        }}
                      >
                        {t("common:button_text_cancel")}
                      </Buttons.Button>
                      <Buttons.Button
                        onClick={submitForm}
                        loading={isSubmitting}
                      >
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
