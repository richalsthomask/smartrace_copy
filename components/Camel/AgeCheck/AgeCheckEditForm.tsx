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

function AgeCheckEditForm() {
  const { back, locale, query } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    raceTrackList,
    raceTrackListStatus,
    ageCheckDecisionTypes,
    ageCheckDecisionTypeStatus,
  } = useSelector((state: any) => state.common);
  const { ageBreedCheckDetails, ageBreedCheckDetailsFetchingStatus } =
    useSelector((state: any) => state.ageBreedCheck);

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

  return ageBreedCheckDetailsFetchingStatus === "loading" ? (
    <FormLoader />
  ) : (
    <Fragment>
      <CamelDetails>
        <Row gutter={[16, 8]}>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:age_check_details_label_ApplicationNo")}</Label>
              <Value>{ageBreedCheckDetails?.ApplicationNo || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:age_check_details_label_IdCardNo")}</Label>
              <Value>{ageBreedCheckDetails?.IdCardNo || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:age_check_details_label_StatusName")}</Label>
              <Value>{ageBreedCheckDetails?.StatusName || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:age_check_details_label_ContactNo")}</Label>
              <Value>{ageBreedCheckDetails?.ContactNo || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t("common:banned_camel_details_label_MicrochipNumber")}
              </Label>
              <Value>{ageBreedCheckDetails?.MicroChipNo || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t("common:self_training_camel_details_label_CamelName")}
              </Label>
              <Value>
                {locale === "ar"
                  ? ageBreedCheckDetails?.CamelNameA || "-"
                  : ageBreedCheckDetails?.CamelNameE || "-"}
              </Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t("common:self_training_camel_details_label_CamelName")}
              </Label>
              <Value>
                {locale === "ar"
                  ? ageBreedCheckDetails?.CamelNameA || "-"
                  : ageBreedCheckDetails?.CamelNameE || "-"}
              </Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:self_training_camel_details_label_Age")}</Label>
              <Value>{ageBreedCheckDetails?.CamelAgeName || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:banned_camel_details_label_GenderName")}</Label>
              <Value>{ageBreedCheckDetails?.GenderName || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t("common:self_training_camel_details_label_Category")}
              </Label>
              <Value>{ageBreedCheckDetails?.CamelCategoryName || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t(
                  "common:self_training_camel_details_label_ParticipantNumber"
                )}
              </Label>
              <Value>
                {ageBreedCheckDetails?.DisplayParticipantNumber || "-"}
              </Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t("common:self_training_camel_details_label_ParticipantName")}
              </Label>
              <Value>
                {locale === "ar"
                  ? ageBreedCheckDetails?.ParticipantNameA || "-"
                  : ageBreedCheckDetails?.ParticipantNameE || "-"}
              </Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t("common:self_training_camel_details_label_TrainerNumber")}
              </Label>
              <Value>{ageBreedCheckDetails?.TrainerNumber || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t("common:self_training_camel_details_label_TrainerName")}
              </Label>
              <Value>
                {locale === "ar"
                  ? ageBreedCheckDetails?.TrainerNameA || "-"
                  : ageBreedCheckDetails?.TrainerNameA || "-"}
              </Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:age_check_details_label_RequestedBy")}</Label>
              <Value>{ageBreedCheckDetails?.RequestedBy || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:age_check_details_label_RequestedDate")}</Label>
              <Value>
                {moment(ageBreedCheckDetails?.RequestedDate).format(
                  "DD/MM/YYYY"
                ) || "-"}
              </Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>
                {t("common:age_check_details_label_RequestComment")}
              </Label>
              <Value>
                {_.split(ageBreedCheckDetails?.RequestComment, ":") || "-"}
              </Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:age_check_details_label_VerifiedBy")}</Label>
              <Value>{ageBreedCheckDetails?.VerifiedBy || "-"}</Value>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <Label>{t("common:age_check_details_label_VerifiedDate")}</Label>
              <Value>
                {ageBreedCheckDetails?.VerifiedDate
                  ? moment(ageBreedCheckDetails?.VerifiedDate).format(
                      "DD/MM/YYYY"
                    )
                  : "-"}
              </Value>
            </DetailItem>
          </Col>
        </Row>
      </CamelDetails>
      <Formik
        initialValues={{
          Type: 1,
          AgeCheckId: ageBreedCheckDetails?.Id,
          MicroChipNo: ageBreedCheckDetails?.MicroChipNo,
          TrackId: ageBreedCheckDetails?.TrackId,
          HoldResult: ageBreedCheckDetails?.HoldResult ? "True" : "False",
          IsBlocked: ageBreedCheckDetails?.IsBlocked ? "True" : "False",
          VerifierComments: "",
          InitialDecisionAgeCheck:
            ageBreedCheckDetails?.InitialDecisionAgeCheck == 0
              ? null
              : ageBreedCheckDetails?.InitialDecisionAgeCheck,
          FinalDecisionAgeCheck: null,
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
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={8} xxl={8}>
                <FormField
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
                      {item?.name}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={8} xxl={8}>
                <FormField
                  showSearch
                  name="InitialDecisionAgeCheck"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  allowClear
                  disabled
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
                      {item?.name}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={8} xxl={8}>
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
                      {item?.name}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={8} xxl={8}>
                <StyledCheckbox>
                  <Checkbox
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
              <Col xs={24} sm={24} md={24} lg={12} xl={8} xxl={8}>
                <StyledCheckbox>
                  <Checkbox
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
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  component={Inputs.TextArea}
                  name="VerifierComments"
                  label={t("form:age_check_label_VerifierComments")}
                  placeholder={t("form:age_check_placeholder_VerifierComments")}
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
                      back();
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
    </Fragment>
  );
}

export default AgeCheckEditForm;
