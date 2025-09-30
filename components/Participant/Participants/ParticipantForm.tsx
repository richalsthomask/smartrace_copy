import React from "react";
import * as Yup from "yup";
import moment from "moment";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import FormField from "../../FormField";
import { FormLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Checkbox from "../../../components/CustomTable/TableCheckbox";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  createNewParticipant,
  resetParticipant,
  updateParticipant,
} from "../../../store/slices/participantSlice";
import { useRouter } from "next/router";
import dayjs from "dayjs";

function ParticipantForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const locale = router.locale;

  const { participant, participantFetchingStatus } = useSelector(
    (state: any) => state.participant
  );

  const {
    countryList,
    countryListStatus,
    participantTypeList,
    participantTypeListStatus,
    locationTypeListStatus,
    locationTypeList,
    participantStatusListStatus,
    participantStatusList,
  } = useSelector((state: any) => state.common);

  const participantSchema = Yup.object().shape({
    ParticipantNameE: Yup.string().required(() =>
      t("validation:participant_ParticipantNameE_required")
    ),
    ParticipantNameA: Yup.string().required(() =>
      t("validation:participant_ParticipantNameA_required")
    ),
    // ParticipantNumber: Yup.string().required(() =>
    //   t("validation:participant_ParticipantNumber_required")
    // ),
    ExpiryDate: Yup.string().nullable(),
    RegistrationDate: Yup.string().nullable(),
    // DOB: Yup.string().required(() => t("validation:participant_DOB_required")),
    DOB: Yup.string().nullable(),
    Email: Yup.string().email(() => t("validation:participant_Email_valid")),
    ParticipantType: Yup.string().required(() =>
      t("validation:participant_ParticipantType_required")
    ),
    LocationType: Yup.string().required(() =>
      t("validation:participant_LocationType_required")
    ),
    RegistrationPlace: Yup.string().required(() =>
      t("validation:participant_RegistrationPlace_required")
    ),
    // CountryOfRegistration: Yup.string().required(() =>
    //   t("validation:participant_CountryOfRegistration_required")
    // ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createNewParticipant(data) as any);
    setSubmitting(false);
    if (createNewParticipant.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:participant_new_participant_created_successfully"),
          type: "success",
        })
      );
      dispatch(resetParticipant());
      router.back();
    } else {
      setErrors(resultAction?.payload);
    }
  };

  const updateData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(
      updateParticipant({ Id: participant?.Id, ...data }) as any
    );
    setSubmitting(false);
    if (updateParticipant.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:participant_participant_updated_successfully"),
          type: "success",
        })
      );
      dispatch(resetParticipant());
      router.back();
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return participantFetchingStatus === "loading" ? (
    <FormLoader />
  ) : (
    <Formik
      initialValues={{
        ParticipantNumber: participant ? participant?.ParticipantNumber : "",
        ParticipantNameE: participant ? participant?.ParticipantNameE : "",
        ParticipantNameA: participant ? participant?.ParticipantNameA : "",
        IdNumber: participant ? participant?.IdNumber : "",
        ParticipantType: participant ? participant?.ParticipantType : null,
        ParticipantStatus: participant ? participant?.ParticipantStatus : null,
        RegistrationPlace: participant ? participant?.RegistrationPlace : null,
        LocationType: participant ? participant?.LocationType : null,
        Address: participant ? participant?.Address : "",
        CountryOfRegistration: participant
          ? participant?.CountryOfRegistration
          : null,
        DOB: participant
          ? participant?.DOB
            ? dayjs(participant?.DOB)
            : null
          : null,
        Email: participant ? participant?.Email : "",
        IdIssuedCountry: participant
          ? participant?.IdIssuedCountry > 0
            ? participant?.IdIssuedCountry
            : null
          : null,
        MobileNumber: participant ? participant?.MobileNumber : "",
        Nation: participant
          ? participant?.Nation > 0
            ? participant?.Nation
            : null
          : null,
        RegistrationDate: participant?.RegistrationDate
          ? dayjs(participant?.RegistrationDate)
          : null,
        ExpiryDate: participant?.ExpiryDate
          ? dayjs(participant?.ExpiryDate)
          : null,
        Remarks: participant ? participant?.Remarks : "",
        IsTaligUser: participant ? participant?.IsTaligUser : false,
        TaligNeckNumber: participant ? participant?.TaligNeckNumber : "",
      }}
      enableReinitialize={participant}
      validationSchema={participantSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          RegistrationDate: data?.RegistrationDate
            ? dayjs(data?.RegistrationDate).format("YYYY-MM-DD")
            : null,
          ExpiryDate: data?.ExpiryDate
            ? dayjs(data?.ExpiryDate).format("YYYY-MM-DD")
            : null,
          DOB: data?.DOB ? dayjs(data?.DOB).format("YYYY-MM-DD") : null,
        };
        // return;
        participant
          ? updateData(payload, setErrors, resetForm, setSubmitting)
          : saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ isSubmitting, errors, submitForm, values, setFieldValue }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="ParticipantNumber"
                label={t("form:participant_label_ParticipantNumber")}
                placeholder={t(
                  "form:participant_placeholder_ParticipantNumber"
                )}
                children={undefined}
                submitButton={undefined}
                maxLength="100"
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="CountryOfRegistration"
                submitButton={undefined}
                validateStatus={false}
                allowClear
                component={Inputs.Select}
                optionFilterProp="children"
                loading={countryListStatus === "loading"}
                label={t("form:participant_label_CountryOfRegistration")}
                placeholder={t(
                  "form:participant_placeholder_CountryOfRegistration"
                )}
              >
                {countryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`country-list-item-${
                      item?.id + "-" + item?.countryName + index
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
                component={Inputs.Input}
                name="ParticipantNameE"
                label={t("form:participant_label_ParticipantNameE")}
                placeholder={t("form:participant_placeholder_ParticipantNameE")}
                children={undefined}
                submitButton={undefined}
                maxLength="100"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="ParticipantNameA"
                label={t("form:participant_label_ParticipantNameA")}
                placeholder={t("form:participant_placeholder_ParticipantNameA")}
                children={undefined}
                // leftAlign
                submitButton={undefined}
                maxLength="100"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="ParticipantType"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={participantTypeListStatus === "loading"}
                label={t("form:participant_label_ParticipantType")}
                placeholder={t("form:participant_placeholder_ParticipantType")}
              >
                {participantTypeList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`participant-type-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="LocationType"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={locationTypeListStatus === "loading"}
                label={t("form:participant_label_LocationType")}
                placeholder={t("form:participant_placeholder_LocationType")}
              >
                {locationTypeList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`location-type-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="DOB"
                component={Inputs.Datepicker}
                label={t("form:participant_label_DOB")}
                placeholder={t("form:participant_placeholder_DOB")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Nation"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                allowClear
                loading={countryListStatus === "loading"}
                label={t("form:participant_label_Nation")}
                placeholder={t("form:participant_placeholder_Nation")}
              >
                {countryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`country-list-item-${
                      item?.id + "-" + item?.countryName + index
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
                component={Inputs.Input}
                name="MobileNumber"
                label={t("form:participant_label_MobileNumber")}
                placeholder={t("form:participant_placeholder_MobileNumber")}
                children={undefined}
                submitButton={undefined}
                maxLength="100"
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="Email"
                label={t("form:participant_label_Email")}
                placeholder={t("form:participant_placeholder_Email")}
                children={undefined}
                validateStatus={false}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="IdNumber"
                label={t("form:participant_label_IdNumber")}
                placeholder={t("form:participant_placeholder_IdNumber")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="IdIssuedCountry"
                validateStatus={false}
                allowClear
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={countryListStatus === "loading"}
                label={t("form:participant_label_IdIssuedCountry")}
                placeholder={t("form:participant_placeholder_IdIssuedCountry")}
              >
                {countryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`country-list-item-${
                      item?.id + "-" + item?.countryName + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="RegistrationDate"
                component={Inputs.Datepicker}
                label={t("form:participant_label_RegistrationDate")}
                placeholder={t("form:participant_placeholder_RegistrationDate")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="ExpiryDate"
                component={Inputs.Datepicker}
                label={t("form:participant_label_ExpiryDate")}
                placeholder={t("form:participant_placeholder_ExpiryDate")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="Address"
                label={t("form:participant_label_Address")}
                placeholder={t("form:participant_placeholder_Address")}
                children={undefined}
                validateStatus={false}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="Remarks"
                label={t("form:participant_label_Remarks")}
                placeholder={t("form:participant_placeholder_Remarks")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="ParticipantStatus"
                validateStatus={false}
                allowClear
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={participantStatusListStatus === "loading"}
                label={t("form:participant_label_ParticipantStatus")}
                placeholder={t(
                  "form:participant_placeholder_ParticipantStatus"
                )}
              >
                {participantStatusList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`participant-status-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="RegistrationPlace"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={locationTypeListStatus === "loading"}
                label={t("form:participant_label_RegistrationPlace")}
                placeholder={t(
                  "form:participant_placeholder_RegistrationPlace"
                )}
              >
                {locationTypeList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`location-type-list-item-${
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
          <Row gutter={[16, 8]} align="middle">
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <Checkbox
                checked={values?.IsTaligUser}
                onChange={(e: any) => {
                  if (e.target.checked) {
                    setFieldValue("IsTaligUser", true);
                  } else {
                    setFieldValue("IsTaligUser", false);
                  }
                }}
              >
                {t("form:participant_label_IsTaligUser")}
              </Checkbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="TaligNeckNumber"
                label={t("form:participant_label_TaligNeckNumber")}
                placeholder={t("form:participant_placeholder_TaligNeckNumber")}
                children={undefined}
                validateStatus={false}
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
                    router.back();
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
  );
}

export default ParticipantForm;
