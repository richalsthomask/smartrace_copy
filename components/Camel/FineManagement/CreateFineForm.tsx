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
import React, { useCallback, useEffect, useState } from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import {
  formModalToggler,
  getCamelSearchList,
  getFineCategory,
  getFineReason,
  getParticipantSearchList,
  resetCamelSearchList,
  resetParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import Buttons from "../../Buttons";
import { DetailItem } from "../style";
import { DetailLabel, DetailValue } from "../../ResultManagement/style";
import { StyledCheckbox } from "../AgeCheck/style";
import dayjs from "dayjs";
import { createFine, getFineList } from "../../../store/slices/fineSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import * as Yup from "yup";
import ReadOnlyTextField from "../../ReadOnlyTextField";
import _, { debounce } from "lodash";

function CreateFineForm() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { locale } = useRouter();

  useEffect(() => {
    dispatch(getFineCategory({}) as any);
    dispatch(getFineReason({}) as any);
  }, [dispatch]);

  const [searchText, setSearchText] = useState<string | null>(null);

  const { filters } = useSelector((state: any) => state.fine);
  const {
    participantsList,
    participantListStatus,
    camelsList,
    camelListStatus,
    fineCategoryList,
    fineCategoryListStatus,
    fineReasonList,
    fineReasonListStatus,
  } = useSelector((state: any) => state.common);

  const fineSummarySchema = Yup.object().shape({
    ParticipantId: Yup.string().required(() =>
      t("validation:search_camel_ParticipantId_required")
    ),
    CamelId: Yup.number().required(() =>
      t("validation:trophy_qualification_CamelId_required")
    ),
    Category: Yup.string().required(() =>
      t("validation:fine_summary_Category_required")
    ),
    Reason: Yup.string().required(() =>
      t("validation:fine_summary_Reason_required")
    ),
    FineAmount: Yup.number()
      .required(() => t("validation:fine_summary_FineAmount_required"))
      .typeError(() => t("validation:races_FineAmount_type")),
  });

  const handleParticipantPopupScroll = async (
    e: React.UIEvent<HTMLDivElement>
  ) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getParticipantSearchList({
          searchText: searchText,
          beginIndex: participantsList?.length, // Update with appropriate values
          endIndex: participantsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleParticipantSearch = async (value: string) => {
    debouncedParticipantSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedParticipantSearch = useCallback(
    debounce((value) => {
      dispatch(
        getParticipantSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleParticipantSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getParticipantSearchList({
        searchText: "",
        beginIndex: 0,
        endIndex: ENDINDEX,
      }) as any // Add type assertion if needed
    );
  };
  const handleCamelPopupScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getCamelSearchList({
          searchText: searchText,
          beginIndex: camelsList?.length, // Update with appropriate values
          endIndex: camelsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleCamelSearch = async (value: string) => {
    debouncedCamelSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedCamelSearch = useCallback(
    debounce((value) => {
      dispatch(
        getCamelSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleCamelSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getCamelSearchList({
        searchText: "",
        beginIndex: 0,
        endIndex: ENDINDEX,
      }) as any // Add type assertion if needed
    );
  };

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createFine(data) as any);
    setSubmitting(false);
    if (createFine.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:lab_test_fine_created_successfully"),
          type: "success",
        })
      );
      dispatch(
        getFineList({
          beginIndex: "",
          endIndex: "",
          ...filters,
          // teamId: 3,
        }) as any
      );
      dispatch(formModalToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        HoldResult: "False",
        IscamelBanned: "False",
        IsOwnerBanned: "False",
        BanPeriodFrom: null,
        BanPeriodTo: null,
        AppointmentDate: null,
        Category: null,
        Reason: null,
        Comment: "",
        FineAmount: "",
        FineType: 3,
        Team: 3,
        CamelId: null,
        ParticipantId: null,
      }}
      validationSchema={fineSummarySchema}
      enableReinitialize
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          AppointmentDate: dayjs(data.AppointmentDate).format("YYYY-MM-DD"),
          BanPeriodFrom: dayjs(data.BanPeriodFrom).format("YYYY-MM-DD"),
          BanPeriodTo: dayjs(data.BanPeriodTo).format("YYYY-MM-DD"),
          LabResultId: "",
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, resetForm, setFieldValue, values, isSubmitting }) => (
        <Form layout="vertical">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                showSearch
                isSearchable
                allowClear
                name="ParticipantId"
                // validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                onSearchClick={handleParticipantSearchClick}
                onClear={() => dispatch(resetParticipantSearchList({}))}
                loading={participantListStatus === "loading"}
                label={t("common:create_fine_label_participant")}
                placeholder={t("common:create_fine_placeholder_participant")}
              >
                {participantsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`participant-list-item-${
                      item?.ParticipantId + "-" + index
                    }`}
                    value={item?.ParticipantId}
                  >
                    {item?.CountryOfRegistrationCode +
                      " - " +
                      item?.ParticipantNumber +
                      " - " +
                      item?.ParticipantName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <ReadOnlyTextField
                label={t("form:lab_test_update_label_RegistrationCountry")}
                value={
                  _.find(
                    participantsList,
                    (participant) =>
                      participant.ParticipantId == values?.ParticipantId
                  )?.CountryOfRegistration || "-"
                }
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                showSearch
                isSearchable
                name="CamelId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleCamelSearch}
                onPopupScroll={handleCamelPopupScroll}
                onSearchClick={handleCamelSearchClick}
                onClear={() => dispatch(resetCamelSearchList({}))}
                loading={camelListStatus === "loading"}
                label={t("form:age_check_and_camel_label_camel")}
                placeholder={t("form:age_check_and_camel_placeholder_camel")}
              >
                {camelsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-list-item-${
                      item?.CamelId + "-" + item?.MicrochipNumber + "-" + index
                    }`}
                    value={item?.CamelId}
                  >
                    {item?.MicrochipNumber + " - " + item?.CamelName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Category"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                allowClear
                loading={fineCategoryListStatus === "loading"}
                label={t("form:fine_payment_label_Category")}
                placeholder={t("form:fine_payment_placeholder_Category")}
              >
                {fineCategoryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`fine-payment-category-list-item-${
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
                  {t("form:lab_test_update_label_HoldResult")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
          </Row>
          <Row gutter={[16, 8]} align="middle">
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <StyledCheckbox
                style={{
                  margin: 0,
                }}
              >
                <Checkbox
                  checked={values?.IscamelBanned === "True"}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFieldValue("IscamelBanned", "True");
                    } else {
                      setFieldValue("IscamelBanned", "False");
                    }
                  }}
                >
                  {t("form:lab_test_update_label_IscamelBanned")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <StyledCheckbox
                style={{
                  margin: 0,
                }}
              >
                <Checkbox
                  checked={values?.IsOwnerBanned === "True"}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFieldValue("IsOwnerBanned", "True");
                    } else {
                      setFieldValue("IsOwnerBanned", "False");
                    }
                  }}
                >
                  {t("form:lab_test_update_label_IsOwnerBanned")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="FineAmount"
                label={t("form:races_label_FineAmount")}
                placeholder={t("form:races_placeholder_FineAmount")}
                children={undefined}
                submitButton={undefined}
                number={true}
                maxLength="6"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="AppointmentDate"
                component={Inputs.Datepicker}
                label={t(
                  "form:age_breed_check_appointment_label_AppointmentDate"
                )}
                placeholder={t(
                  "form:age_breed_check_appointment_placeholder_AppointmentDate"
                )}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Reason"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                allowClear
                loading={fineReasonListStatus === "loading"}
                label={t("form:fine_payment_label_Reason")}
                placeholder={t("form:fine_payment_placeholder_Reason")}
              >
                {fineReasonList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`fine-payment-category-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            {/* <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="BanPeriodFrom"
                component={Inputs.Datepicker}
                label={t("form:banned_camel_label_PeriodFrom")}
                placeholder={t("form:banned_camel_placeholder_PeriodFrom")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="BanPeriodTo"
                component={Inputs.Datepicker}
                label={t("form:banned_camel_label_PeriodTo")}
                placeholder={t("form:banned_camel_placeholder_PeriodTo")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col> */}
          </Row>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={12} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="Comment"
                label={t("form:lab_test_update_label_FineComment")}
                placeholder={t("form:lab_test_update_placeholder_FineComment")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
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
  );
}

export default CreateFineForm;
