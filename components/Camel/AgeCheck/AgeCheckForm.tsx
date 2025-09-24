import React, { Fragment, useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CamelDetailsLoader, FormLoader } from "../../Loaders";
import { Formik } from "formik";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import {
  getCamelDetailById,
  resetCamel,
} from "../../../store/slices/camelSlice";
import {
  Checkbox,
  Col,
  Divider,
  Form,
  Radio,
  RadioChangeEvent,
  Row,
  Select as SelectOption,
  Space,
} from "antd";
import FormField from "../../FormField";
import * as Yup from "yup";
import Inputs from "../../Inputs";
import {
  formModalFiveToggler,
  getAgeCheckDecisionType,
  getCamelSearchList,
  getDecisionMode,
  getRaceTrackList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { CamelDetails, DetailItem, Label, Value } from "../style";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  createAgeBreedCheck,
  resetAgeBreedCheckDetails,
} from "../../../store/slices/ageBreedCheckSlice";
import _, { debounce } from "lodash";
import { RadioGroupWrapper, StyledCheckbox } from "./style";
import Buttons from "../../Buttons";
import ReadOnlyTextField from "../../ReadOnlyTextField";

function AgeCheckForm({ setCurrentPage }: { setCurrentPage: any }) {
  const { locale, back } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState<string | null>(null);

  const {
    camelsList,
    camelListStatus,
    raceTrackList,
    raceTrackListStatus,
    ageCheckDecisionTypes,
    ageCheckDecisionTypeStatus,
    decisionModes,
  } = useSelector((state: any) => state.common);

  const { camel, camelFetchingStatus } = useSelector(
    (state: any) => state.camel
  );

  const ageCheckSchema = Yup.object().shape({
    TrackId: Yup.string().required(() =>
      t("validation:age_check_TrackId_required")
    ),
    ContactNo: Yup.number()
      .required(() => t("validation:age_check_ContactNo_required"))
      .typeError(() => t("validation:age_check_ContactNo_type")),
    AgeBreeCheckDecisionMode: Yup.number().required(() =>
      t("validation:age_check_decision_mode_required")
    ),
    InitialDecisionAgeCheck: Yup.string().when(
      "AgeBreeCheckDecisionMode",
      ([AgeBreeCheckDecisionMode], schema) => {
        return AgeBreeCheckDecisionMode === 1
          ? schema.required(() =>
              t("validation:age_check_InitialDecisionAgeCheck_required")
            )
          : schema.notRequired();
      }
    ),
    FinalDecisionAgeCheck: Yup.string().when(
      "AgeBreeCheckDecisionMode",
      ([AgeBreeCheckDecisionMode], schema) => {
        return AgeBreeCheckDecisionMode !== 1
          ? schema.required(() =>
              t("validation:age_check_FinalDecisionAgeCheck_required")
            )
          : schema.notRequired();
      }
    ),
  });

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
    setSearchText(value);
    debouncedCamelSearch(value);
  };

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
  // console.log("camel", camel)
  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createAgeBreedCheck(data) as any);
    setSubmitting(false);
    if (createAgeBreedCheck.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:age_breed_check_new_age_check_created_successfully",
            {
              type: locale === "ar" ? "عمر" : "Age",
            }
          ),
          type: "success",
        })
      );
      dispatch(resetAgeBreedCheckDetails());
      dispatch(formModalFiveToggler(false));
      dispatch(resetCamel());
      setCurrentPage(1);
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Fragment>
      <Formik
        initialValues={{
          camelId: null,
        }}
        onSubmit={(data) => {
          dispatch(
            getCamelDetailById({
              camelId: data?.camelId,
            }) as any
          );
          dispatch(getDecisionMode({}) as any);
          dispatch(getRaceTrackList({}) as any);
          dispatch(getAgeCheckDecisionType({}) as any);
        }}
      >
        {({ submitForm, resetForm, setFieldValue, values }) => (
          <Form layout="vertical" autoComplete="off">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <FormField
                  showSearch
                  isSearchable
                  onSelect={submitForm}
                  name="camelId"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  onSearch={handleCamelSearch}
                  onPopupScroll={handleCamelPopupScroll}
                  onSearchClick={handleCamelSearchClick}
                  loading={camelListStatus === "loading"}
                  label={t("form:age_check_and_camel_label_camel")}
                  placeholder={t("form:age_check_and_camel_placeholder_camel")}
                  type="number"
                >
                  {camelsList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`camel-list-item-${
                        item?.CamelId +
                        "-" +
                        item?.MicrochipNumber +
                        "-" +
                        index
                      }`}
                      value={item?.CamelId}
                    >
                      {item?.MicrochipNumber + " - " + item?.CamelName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
      {camelFetchingStatus === "loading" ? (
        <CamelDetails>
          <CamelDetailsLoader />
        </CamelDetails>
      ) : camel ? (
        <Formik
          initialValues={{
            Type: 1,
            CamelId: camel?.Id,
            ContactNo: camel?.AgeBreedCheckContact,
            IdCardNo: camel?.AgeBreedCheckIdCardNumber,
            RequestComment: "",
            TrackId: null,
            IsAppointmentRequired: "False",
            HoldResult: "False",
            IsBlocked: "False",
            VerifierComments: "",
            AgeBreeCheckDecisionMode: null,
            InitialDecisionAgeCheck: null,
            FinalDecisionAgeCheck: null,
          }}
          validationSchema={ageCheckSchema}
          onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
            const payload = {
              ...data,
            };
            saveData(payload, setErrors, resetForm, setSubmitting);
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
                    label={t("common:age_check_details_micropchipNumber")}
                    value={camel?.MicrochipNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <FormField
                    showSearch
                    name="TrackId"
                    // validateStatus={false}
                    submitButton={undefined}
                    component={Inputs.Select}
                    optionFilterProp="children"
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
                  <ReadOnlyTextField
                    label={t("common:self_training_camel_details_label_Age")}
                    value={camel?.AgeName || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t(
                      "common:self_training_camel_details_label_Category"
                    )}
                    value={camel?.CamelCategoryName || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:breed_check_details_owner_number")}
                    value={camel?.DisplayParticipantNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_owner")}
                    value={
                      locale === "ar"
                        ? camel?.ParticipantA || "-"
                        : camel?.ParticipantE || "-"
                    }
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_owner_contact_number")}
                    value={camel?.ParticipantContact || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_owner_id_number")}
                    value={camel?.ParticipantIdNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:breed_check_details_trainer_number")}
                    value={camel?.DisplayTrainerNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:breed_check_details_trainer")}
                    value={
                      locale === "ar"
                        ? camel?.TrainerNameA || "-"
                        : camel?.TrainerNameE || "-"
                    }
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_trainer_contact_number")}
                    value={camel?.TrainerContact || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_trainer_id_number")}
                    value={camel?.TrainerIdNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="ContactNo"
                    label={t("form:age_check_label_ContactNo")}
                    placeholder={t("form:age_check_placeholder_ContactNo")}
                    children={undefined}
                    submitButton={undefined}
                    maxLength="18"
                    type="number"
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:breed_check_details_ParticipantIdNumber")}
                    value={camel?.AgeBreedCheckIdCardNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  {/* <RadioGroupWrapper>
                    <p style={{ marginBottom: "10px" }}>
                      {t("form:age_breed_check_label_DecisionMode")}
                    </p>
                    <Radio.Group
                      optionType="button"
                      buttonStyle="solid"
                      value={values.AgeBreeCheckDecisionMode}
                      onChange={({ target: { value } }: RadioChangeEvent) => {
                        setFieldValue("AgeBreeCheckDecisionMode", value);
                        setFieldValue("FinalDecisionAgeCheck", null);
                        setFieldValue("InitialDecisionAgeCheck", null);
                      }}
                      options={_.map(decisionModes, (mode, index) => ({
                        label: mode?.name,
                        value: mode?.id,
                      }))}
                    />
                  </RadioGroupWrapper> */}
                  <FormField
                    showSearch
                    name="AgeBreeCheckDecisionMode"
                    submitButton={undefined}
                    component={Inputs.Select}
                    optionFilterProp="children"
                    // allowClear
                    loading={ageCheckDecisionTypeStatus === "loading"}
                    label={t("form:age_check_label_DecisionType")}
                    placeholder={t("form:age_check_placeholder_DecisionType")}
                  >
                    {/* <SelectOption.Option
                      key={`age-check-decision-mode-type-list-item-0-d-select}`}
                      value=""
                    >
                      {t("form:age_check_placeholder_DecisionType_select")}
                    </SelectOption.Option> */}
                    {decisionModes?.map((item: any, index: any) => (
                      <SelectOption.Option
                        key={`age-check-decision-mode-type-list-item-${
                          item?.id + "-" + item?.name + index
                        }`}
                        value={item?.id}
                      >
                        {locale === "ar" ? item?.arabicName : item?.englishName}
                      </SelectOption.Option>
                    ))}
                  </FormField>
                </Col>
                {values.AgeBreeCheckDecisionMode == 1 ? (
                  <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                    <FormField
                      showSearch
                      name="InitialDecisionAgeCheck"
                      // validateStatus={false}
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      loading={ageCheckDecisionTypeStatus === "loading"}
                      label={t("form:age_check_label_DecisionType")}
                      placeholder={t("form:age_check_placeholder_DecisionType")}
                    >
                      {ageCheckDecisionTypes?.map((item: any, index: any) => (
                        <SelectOption.Option
                          key={`age-check-decision-type-list-item-${
                            item?.id + "-" + item?.name + index
                          }`}
                          value={item?.id}
                        >
                          {locale === "ar"
                            ? item?.arabicName
                            : item?.englishName}
                        </SelectOption.Option>
                      ))}
                    </FormField>
                  </Col>
                ) : (
                  <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                    <FormField
                      showSearch
                      name="FinalDecisionAgeCheck"
                      // validateStatus={false}
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      loading={ageCheckDecisionTypeStatus === "loading"}
                      label={t("form:age_check_label_DecisionType")}
                      placeholder={t("form:age_check_placeholder_DecisionType")}
                    >
                      {ageCheckDecisionTypes?.map((item: any, index: any) => (
                        <SelectOption.Option
                          key={`age-check-decision-type-list-item-${
                            item?.id + "-" + item?.name + index
                          }`}
                          value={item?.id}
                        >
                          {locale === "ar"
                            ? item?.arabicName
                            : item?.englishName}
                        </SelectOption.Option>
                      ))}
                    </FormField>
                  </Col>
                )}
                <Col xs={24} sm={24} md={24} lg={12} xl={8} xxl={8}>
                  <StyledCheckbox>
                    <Checkbox
                      checked={values?.IsAppointmentRequired === "True"}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFieldValue("IsAppointmentRequired", "True");
                        } else {
                          setFieldValue("IsAppointmentRequired", "False");
                        }
                      }}
                    >
                      {t("form:age_check_label_AppointmentRequired")}
                    </Checkbox>
                  </StyledCheckbox>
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
                    name="RequestComment"
                    label={t("form:age_check_label_RequestComment")}
                    placeholder={t("form:age_check_placeholder_RequestComment")}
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
                        dispatch(formModalFiveToggler(false));
                        dispatch(resetCamel());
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

export default AgeCheckForm;
