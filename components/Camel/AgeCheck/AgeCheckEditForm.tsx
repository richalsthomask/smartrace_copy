import React, { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FormLoader } from "../../Loaders";
import { Formik } from "formik";
import * as Yup from "yup";
import {
  Col,
  Divider,
  Form,
  Row,
  Space,
  Select as SelectOption,
  Checkbox,
} from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useTranslation } from "react-i18next";
import {
  getAgeBreedCheckAppointments,
  resetAgeBreedCheckDetails,
  updateAgeBreedCheck,
} from "../../../store/slices/ageBreedCheckSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { useRouter } from "next/router";
import Buttons from "../../Buttons";
import { CamelDetails, DetailItem, Label, Value } from "../style";
import moment from "moment";
import { StyledCheckbox } from "./style";
import _ from "lodash";
import ReadOnlyTextField from "../../ReadOnlyTextField";
import dayjs from "dayjs";

function AgeCheckEditForm() {
  const { back, locale, query } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    raceTrackList,
    raceTrackListStatus,
    ageCheckDecisionTypes,
    ageCheckDecisionTypeStatus,
    ageBreedCheckStatusList,
    ageBreedCheckStatusListStatus,
  } = useSelector((state: any) => state.common);
  const {
    ageBreedCheckDetails,
    ageBreedCheckDetailsFetchingStatus,
    ageBreedCheckClosed,
  } = useSelector((state: any) => state.ageBreedCheck);
  // console.log("ageBreedCheckDetails", ageBreedCheckDetails, ageBreedCheckDetails?.FinalDecisionAgeCheck, !_.isNull(ageBreedCheckDetails?.FinalDecisionAgeCheck) , ageBreedCheckDetails?.FinalDecisionAgeCheck !== 0)
  const ageBreedCheckAppointmentEnabled = useSelector(
    (state: any) => state.ageBreedCheckAppointmentEnabled
  );
  // const ageBreedCheckClosed = useSelector((state: ageBreedCheckClosed);
  // console.log("ageBreedCheckClosed", ageBreedCheckClosed)
  const ageCheckSchema = Yup.object().shape({
    TrackId: Yup.string().required(() =>
      t("validation:age_check_TrackId_required")
    ),
  });

  const updateData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateAgeBreedCheck(data) as any);
    setSubmitting(false);
    if (updateAgeBreedCheck.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:age_breed_check_new_age_check_updated_successfully",
            {
              type: locale === "ar" ? "عمر" : "Age",
            }
          ),
          type: "success",
        })
      );
      dispatch(resetAgeBreedCheckDetails());
      back();
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Fragment>
      <div>
        <h3
          style={{
            fontSize: "26px",
            fontWeight: 400,
            margin: 0,
          }}
        >
          {t("common:age_check_details_title", {
            applicationNo: ageBreedCheckDetails?.ApplicationNo,
          })}
        </h3>
      </div>
      <Divider />
      <Formik
        initialValues={{
          Type: 1,
          Id: ageBreedCheckDetails?.Id,
          MicroChipNo: ageBreedCheckDetails?.MicroChipNo,
          TrackId: ageBreedCheckDetails?.TrackId,
          HoldResult: ageBreedCheckDetails?.HoldResult ? "True" : "False",
          IsBlocked: ageBreedCheckDetails?.IsBlocked ? "True" : "False",
          VerifierComments: ageBreedCheckDetails?.VerifierComments
            ? ageBreedCheckDetails?.VerifierComments
            : "",
          InitialDecisionAgeCheck:
            ageBreedCheckDetails?.InitialDecisionAgeCheck == 0
              ? null
              : ageBreedCheckDetails?.InitialDecisionAgeCheck,
          FinalDecisionAgeCheck:
            ageBreedCheckDetails?.FinalDecisionAgeCheck == 0
              ? null
              : ageBreedCheckDetails?.FinalDecisionAgeCheck,
          Status: ageBreedCheckDetails?.Status,
        }}
        enableReinitialize
        validationSchema={ageCheckSchema}
        onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
          const payload = {
            ...data,
          };
          delete payload?.InitialDecisionAgeCheck;
          updateData(payload, setErrors, resetForm, setSubmitting);
        }}
      >
        {({
          submitForm,
          resetForm,
          setFieldValue,
          values,
          errors,
          isSubmitting,
        }) => (
          <Form layout="vertical" autoComplete="off">
            <Row gutter={[16, 8]} align="middle">
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_select_camel")}
                  value={
                    locale === "ar"
                      ? ageBreedCheckDetails?.CamelNameA || "-"
                      : ageBreedCheckDetails?.CamelNameE || "-"
                  }
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_micropchipNumber")}
                  value={ageBreedCheckDetails?.MicroChipNo || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_old_category")}
                  value={ageBreedCheckDetails?.CamelCategoryName || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_age")}
                  value={ageBreedCheckDetails?.CamelAgeName || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_new_category")}
                  value={ageBreedCheckDetails?.CamelCategoryLiveName || "-"}
                />
              </Col>
            </Row>
            <Row gutter={[16, 8]} align="middle">
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_owner_number")}
                  value={ageBreedCheckDetails?.DisplayParticipantNumber || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_owner")}
                  value={
                    locale === "ar"
                      ? ageBreedCheckDetails?.ParticipantNameA || "-"
                      : ageBreedCheckDetails?.ParticipantNameE || "-"
                  }
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_owner_contact_number")}
                  value={ageBreedCheckDetails?.ParticipantContactNo || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_owner_id_number")}
                  value={ageBreedCheckDetails?.ParticipantIdCardNo || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_trainer_number")}
                  value={ageBreedCheckDetails?.DisplayTrainerNumber || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_trainer")}
                  value={
                    locale === "ar"
                      ? ageBreedCheckDetails?.TrainerNameA || "-"
                      : ageBreedCheckDetails?.TrainerNameE || "-"
                  }
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_trainer_contact_number")}
                  value={ageBreedCheckDetails?.TrainerContactNo || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_trainer_id_number")}
                  value={ageBreedCheckDetails?.TrainerIdCardNo || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_contact_number")}
                  value={ageBreedCheckDetails?.ContactNo || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_id_number")}
                  value={ageBreedCheckDetails?.IdCardNo || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <StyledCheckbox>
                  <Checkbox
                    disabled={ageBreedCheckClosed}
                    checked={values?.IsBlocked === "True"}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFieldValue("IsBlocked", "True");
                      } else {
                        setFieldValue("IsBlocked", "False");
                      }
                    }}
                  >
                    {t("form:age_check_label_IsBlocked")}
                  </Checkbox>
                </StyledCheckbox>
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <FormField
                  disabled={ageBreedCheckClosed}
                  showSearch
                  name="TrackId"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  allowClear
                  loading={raceTrackListStatus === "loading"}
                  label={t("form:age_check_label_TrackId")}
                  placeholder={t("form:age_check_placeholder_TrackId")}
                >
                  {raceTrackList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`race-track-list-item-${
                        item?.id + "-" + item?.name + index
                      }`}
                      value={item?.id}
                    >
                      {locale === "ar" ? item?.arabicName : item?.englishName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <StyledCheckbox>
                  <Checkbox
                    disabled={ageBreedCheckClosed}
                    checked={values?.HoldResult === "True"}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFieldValue("HoldResult", "True");
                      } else {
                        setFieldValue("HoldResult", "False");
                      }
                    }}
                  >
                    {t("form:age_check_label_HoldResult")}
                  </Checkbox>
                </StyledCheckbox>
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_appointment_required")}
                  value={ageBreedCheckDetails?.IsAppointmentRequiredString}
                />
              </Col>
            </Row>
            <Space />
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_label_RequestedBy")}
                  value={ageBreedCheckDetails?.RequestedBy || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_label_RequestedDate")}
                  value={
                    ageBreedCheckDetails?.RequestedDate
                      ? dayjs(ageBreedCheckDetails?.RequestedDate).format(
                          "DD/MM/YYYY"
                        )
                      : "-"
                  }
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <FormField
                  disabled
                  showSearch
                  name="InitialDecisionAgeCheck"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  allowClear
                  loading={ageCheckDecisionTypeStatus === "loading"}
                  label={t("form:age_check_label_InitialDecisionAgeCheck")}
                  placeholder={t(
                    "form:age_check_placeholder_InitialDecisionAgeCheck"
                  )}
                >
                  {ageCheckDecisionTypes?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`age-check-decision-type-list-item-${
                        item?.id + "-" + item?.name + index
                      }`}
                      value={item?.id}
                    >
                      {locale === "ar" ? item?.arabicName : item?.englishName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_label_RequestComment")}
                  value={ageBreedCheckDetails?.RequestComment || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_label_VerifiedBy")}
                  value={ageBreedCheckDetails?.VerifiedBy || "-"}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_label_VerifiedDate")}
                  value={
                    ageBreedCheckDetails?.VerifiedDate
                      ? dayjs(ageBreedCheckDetails?.VerifiedDate).format(
                          "DD/MM/YYYY"
                        )
                      : "-"
                  }
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <FormField
                  showSearch
                  name="FinalDecisionAgeCheck"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  allowClear
                  loading={ageCheckDecisionTypeStatus === "loading"}
                  label={t("form:age_check_label_FinalDecisionAgeCheck")}
                  disabled={ageBreedCheckClosed}
                  placeholder={t(
                    "form:age_check_placeholder_FinalDecisionAgeCheck"
                  )}
                >
                  {ageCheckDecisionTypes?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`age-check-decision-type-list-item-${
                        item?.id + "-" + item?.name + index
                      }`}
                      value={item?.id}
                    >
                      {locale === "ar" ? item?.arabicName : item?.englishName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <FormField
                  disabled={ageBreedCheckClosed}
                  component={Inputs.TextArea}
                  name="VerifierComments"
                  label={t("form:age_check_label_VerifierComments")}
                  placeholder={t("form:age_check_placeholder_VerifierComments")}
                  children={undefined}
                  submitButton={undefined}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <FormField
                  showSearch
                  name="Status"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  allowClear
                  loading={ageBreedCheckStatusListStatus === "loading"}
                  label={t("form:age_check_label_Status")}
                  placeholder={t("form:age_check_placeholder_Status")}
                  disabled={
                    ageBreedCheckClosed
                    // ageBreedCheckDetails?.Status == 3 ||
                    // ageBreedCheckDetails?.Status == 4
                  }
                >
                  {ageBreedCheckStatusList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`age-breed-check-status-list-item-${
                        item?.id + "-" + item?.name + index
                      }`}
                      value={item?.id}
                    >
                      {locale === "ar" ? item?.arabicName : item?.englishName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
            </Row>

            <Fragment>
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
                    {ageBreedCheckDetails?.Status == 3 ||
                    ageBreedCheckDetails?.Status == 4 ? null : (
                      <Buttons.Button
                        onClick={submitForm}
                        loading={isSubmitting}
                        disabled={ageBreedCheckClosed}
                      >
                        {t("common:button_text_save")}
                      </Buttons.Button>
                    )}
                  </Space>
                </Col>
              </Row>
            </Fragment>
          </Form>
        )}
      </Formik>
    </Fragment>
  );
}

export default AgeCheckEditForm;
