import { Formik } from "formik";
import { useRouter } from "next/router";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { updateLabTestResult } from "../../../store/slices/labResultSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import * as Yup from "yup";
import _ from "lodash";

function UrineTestResultUpdateForm({
  selectedPreTestResult,
}: {
  selectedPreTestResult: any;
}) {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { locale } = useRouter();

  const { labSubstanceListByType, labSubstanceListByTypeStatus } = useSelector(
    (state: any) => state.labResult
  );
  const { testResultList, testResultListStatus } = useSelector(
    (state: any) => state.common
  );

  const urineTestSchema = Yup.object().shape({
    UrineSubstanceId: Yup.array()
      .required(() =>
        t("validation:lab_result_blood_test_BloodSubstance_required")
      )
      .min(1, () =>
        t("validation:lab_result_blood_test_BloodSubstance_min_length")
      ),
    UrineTestResult: Yup.string().required(() =>
      t("validation:lab_result_blood_test_BloodTestResult_required")
    ),
    UrineTestComment: Yup.string().required(() =>
      t("validation:lab_result_blood_test_BloodTestComment_required")
    ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateLabTestResult(data) as any);
    setSubmitting(false);
    if (updateLabTestResult.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:lab_result_urine_test_update_successfully"),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };
  console.log("selectedPreTestResult", selectedPreTestResult);
  return (
    <Formik
      initialValues={{
        UrineSubstance: [],
        UrineTestComment:
          selectedPreTestResult && selectedPreTestResult?.UrineTestComment
            ? selectedPreTestResult?.UrineTestComment
            : "",
        UrineSubstanceId:
          selectedPreTestResult && selectedPreTestResult?.UrineSubstanceId
            ? _.split(selectedPreTestResult?.UrineSubstanceId, ";").map((id) =>
                parseInt(id)
              )
            : [],
        UrineTestResult:
          selectedPreTestResult && selectedPreTestResult?.UrineTestResult
            ? parseInt(selectedPreTestResult?.UrineTestResult)
            : null,
        SampleSerialNumber: selectedPreTestResult?.SampleSerialNumber || "",
      }}
      enableReinitialize={selectedPreTestResult}
      validationSchema={urineTestSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        delete data.SampleSerialNumber;
        const urineSubstances = _.filter(
          labSubstanceListByType,
          (labSubstanceItem) =>
            _.includes(data?.UrineSubstanceId, labSubstanceItem?.Id)
        );
        const payload = {
          ...data,
          TestType: 2,
          Id: selectedPreTestResult?.Id,
          UrineSubstanceId: _.join(data?.UrineSubstanceId, ";"),
          UrineSubstance: _.join(
            _.map(urineSubstances, (sub) => sub.LabSubstance),
            ";"
          ),
          BloodSubstance: "",
          BloodTestComment: "",
          BloodSubstanceId: "",
          BloodTestResult: "",
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}>
      {({ submitForm, values, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                name="SampleSerialNumber"
                component={Inputs.Input}
                disabled
                validateStatus={false}
                label={t(
                  "form:lab_result_update_blood_test_result_label_SampleSerialNumber"
                )}
                placeholder={t(
                  "form:lab_result_update_blood_test_result_placeholder_SampleSerialNumber"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="UrineSubstanceId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                mode="multiple"
                label={t(
                  "form:lab_result_update_blood_test_result_label_BloodSubstance"
                )}
                placeholder={t(
                  "form:lab_result_update_blood_test_result_placeholder_BloodSubstance"
                )}
                loading={labSubstanceListByTypeStatus === "loading"}>
                {labSubstanceListByType?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`rounds-for-race-list-item-${
                      item?.Id + "-" + item?.LabSubstance + index
                    }`}
                    value={item?.Id}>
                    {item?.LabSubstance}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="UrineTestComment"
                label={t(
                  "form:lab_result_update_blood_test_result_label_BloodTestComment"
                )}
                placeholder={t(
                  "form:lab_result_update_blood_test_result_placeholder_BloodTestComment"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="UrineTestResult"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={testResultListStatus === "loading"}
                label={t(
                  "form:lab_result_update_blood_test_result_label_BloodTestResult"
                )}
                placeholder={t(
                  "form:lab_result_update_blood_test_result_placeholder_BloodTestResult"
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
                    dispatch(formModalTwoToggler(false));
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

export default UrineTestResultUpdateForm;
