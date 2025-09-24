import * as Yup from "yup";
import moment from "moment";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import FormField from "../../FormField";
import React, { useCallback, useEffect, useState } from "react";
import { FormLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import { Label, SwitchWrapper } from "../style";
import { ENDINDEX, colors } from "../../../lib/constants";
import Switch from "../../../components/CustomSwitch";
import { useDispatch, useSelector } from "react-redux";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import {
  formModalToggler,
  getCamelAgeList,
  getCamelCategory,
  getCamelGender,
  getCamelStatus,
  getParticipantSearchList,
  getTrainerSearchList,
  resetParticipantSearchList,
  resetTrainerSearchList,
} from "../../../store/slices/commonSlice";
import _, { debounce } from "lodash";
import {
  createUpdateCamel,
  resetCamel,
} from "../../../store/slices/camelSlice";
import dayjs from "dayjs";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { useRouter } from "next/router";

function SearchCamelForm() {
  const { t } = useTranslation();
  const { locale } = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCamelStatus({}) as any);
    dispatch(getCamelGender({}) as any);
    dispatch(getCamelAgeList({}) as any);
    dispatch(getCamelCategory({}) as any);
  }, [dispatch]);

  const [searchText, setSearchText] = useState<string | null>(null);

  const { camel, camelFetchingStatus } = useSelector(
    (state: any) => state.camel
  );
  const {
    participantsList,
    participantListStatus,
    camelAgeList,
    camelAgeListStatus,
    camelCategoryList,
    camelCategoryListStatus,
    camelGenderListStatus,
    camelGenderList,
    camelStatusListStatus,
    camelStatusList,
    trainersList,
    trainerListStatus,
  } = useSelector((state: any) => state.common);

  useEffect(() => {
    if (camelFetchingStatus === "succeeded") {
      if (camel?.ParticipantNumber) {
        handleParticipantSearch(camel?.ParticipantNumber);
      }
      if (camel?.TrainerNumber) {
        handleTrainerSearch(camel?.TrainerNumber);
      }
    }
  }, [camelFetchingStatus]);

  const searchCamelSchema = Yup.object().shape({
    // CamelNameE: Yup.string().required(() =>
    //   t("validation:search_camel_CamelNameE_required")
    // ),
    CamelNameA: Yup.string().required(() =>
      t("validation:search_camel_CamelNameA_required")
    ),
    // MicrochipNumber: Yup.string().required(() =>
    //   t("validation:search_camel_MicrochipNumber_required")
    // ),
    // Category: Yup.string().required(() =>
    //   t("validation:search_camel_Category_required")
    // ),
    CamelAge: Yup.string().required(() =>
      t("validation:search_camel_CamelAge_required")
    ),
    Gender: Yup.string().required(() =>
      t("validation:search_camel_Gender_required")
    ),
    // CamelStatus: Yup.string().required(() =>
    //   t("validation:search_camel_CamelStatus_required")
    // ),
    RegistrationDate: Yup.string().required(() =>
      t("validation:search_camel_RegistrationDate_required")
    ),
    MicrochipNumber: Yup.string()
      .typeError(() => t("validation:search_camel_MicrochipNumber_type"))
      .nullable(),
    // ParticipantId: Yup.string().required(() =>
    //   t("validation:search_camel_ParticipantId_required")
    // ),
    // TrainerId: Yup.string().required(() =>
    //   t("validation:search_camel_TrainerId_required")
    // ),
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
          searchText: searchText || "",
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

  const handleTrainerPopupScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getTrainerSearchList({
          searchText: searchText || "",
          beginIndex: participantsList?.length, // Update with appropriate values
          endIndex: participantsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleTrainerSearch = async (value: string) => {
    debouncedTrainerSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedTrainerSearch = useCallback(
    debounce((value) => {
      dispatch(
        getTrainerSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleTrainerSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getTrainerSearchList({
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
    const resultAction = await dispatch(createUpdateCamel(data) as any);
    setSubmitting(false);
    if (createUpdateCamel.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: camel
            ? t("common:camel_master_update_success")
            : t("common:camel_master_create_success"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return camelFetchingStatus === "loading" ? (
    <FormLoader />
  ) : (
    <Formik
      initialValues={{
        CamelNameE: camel ? camel?.CamelNameE : "",
        CamelNameA: camel ? camel?.CamelNameA : "",
        MicrochipNumber: camel ? camel?.MicrochipNumber : null,
        Category: camel ? (camel?.Category > 0 ? camel?.Category : null) : null,
        CamelAge: camel ? camel?.CamelAge : null,
        Gender: camel ? camel?.Gender : null,
        CamelStatus: camel
          ? camel?.CamelStatus == 0
            ? null
            : camel?.CamelStatus
          : null,
        RegistrationDate: camel ? dayjs(camel?.RegistrationDate) : null,
        IsActive: camel ? (camel?.IsActive ? "True" : "False") : "True",
        IsTrainerBanned: camel
          ? camel?.IsTrainerBanned
            ? "True"
            : "False"
          : "False",
        IsOwnerBanned: camel
          ? camel?.IsOwnerBanned
            ? "True"
            : "False"
          : "False",
        IsCamelBanned: camel
          ? camel?.IsCamelBanned
            ? "True"
            : "False"
          : "False",
        Id: camel ? camel?.Id : "",
        ParticipantId: camel ? camel?.ParticipantId : null,
        TrainerId: camel ? camel?.TrainerId : null,
      }}
      enableReinitialize={camel}
      validationSchema={searchCamelSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = camel
          ? {
              ...data,
              RegistrationDate: dayjs(data?.RegistrationDate).format(
                "YYYY-MM-DD"
              ),
              ParticipantId:
                typeof data?.ParticipantId === "string"
                  ? data?.ParticipantId?.includes(camel?.ParticipantNumber)
                    ? camel?.ParticipantId
                    : data?.ParticipantId
                  : data?.ParticipantId,
              TrainerId:
                typeof data?.TrainerId === "string"
                  ? data?.TrainerId?.includes(camel?.TrainerNumber)
                    ? camel?.TrainerId
                    : data?.TrainerId
                  : data?.TrainerId,
            }
          : {
              ...data,
              Id: camel?.Id,
              RegistrationDate: dayjs(data?.RegistrationDate).format(
                "YYYY-MM-DD"
              ),
            };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ isSubmitting, errors, submitForm, values, setFieldValue }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="CamelNameE"
                label={t("form:search_camel_label_CamelNameE")}
                placeholder={t("form:search_camel_placeholder_CamelNameE")}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
                maxLength="150"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="CamelNameA"
                label={t("form:search_camel_label_CamelNameA")}
                placeholder={t("form:search_camel_placeholder_CamelNameA")}
                children={undefined}
                // leftAlign
                submitButton={undefined}
                maxLength="150"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                isSearchable
                name="ParticipantId"
                submitButton={undefined}
                component={Inputs.Select}
                validateStatus={false}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                onSearchClick={handleParticipantSearchClick}
                onClear={() => dispatch(resetParticipantSearchList({}))}
                loading={participantListStatus === "loading"}
                label={t("form:search_camel_label_ParticipantNumber")}
                placeholder={t(
                  "form:search_camel_placeholder_ParticipantNumber"
                )}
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
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                isSearchable
                name="TrainerId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleTrainerSearch}
                onPopupScroll={handleTrainerPopupScroll}
                onSearchClick={handleTrainerSearchClick}
                onClear={() => dispatch(resetTrainerSearchList({}))}
                loading={trainerListStatus === "loading"}
                label={t("form:search_camel_label_TrainerNumber")}
                placeholder={t("form:search_camel_placeholder_TrainerNumber")}
                validateStatus={false}
              >
                {trainersList?.map((item: any, index: any) => (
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
              <Row gutter={[16, 0]}>
                <Col span={24}>
                  <FormField
                    component={Inputs.Input}
                    name="MicrochipNumber"
                    label={t("form:search_camel_label_MicrochipNumber")}
                    placeholder={t(
                      "form:search_camel_placeholder_MicrochipNumber"
                    )}
                    children={undefined}
                    // validateStatus={false}
                    submitButton={undefined}
                    maxLength="20"
                    number={true}
                  />
                </Col>
                <Col
                  span={24}
                  style={{
                    marginTop: "-25px",
                  }}
                >
                  {camel && camel?.LinkedMicroChipNumbers ? (
                    <div
                      style={{
                        maxWidth: "100%",
                        display: "flex",
                        flexWrap: "wrap",
                      }}
                    >
                      {_.map(
                        _.split(camel?.LinkedMicroChipNumbers, ","),
                        (linkedMicroChip) => (
                          <span
                            style={{
                              padding: "6px",
                              fontSize: "12px",
                              background: colors?.NEARSIGHTED,
                              borderRadius: "15px",
                              color: colors.MIDNIGHTPINES,
                              margin: "2px",
                            }}
                          >
                            {linkedMicroChip}
                          </span>
                        )
                      )}
                    </div>
                  ) : null}
                </Col>
              </Row>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Category"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelCategoryListStatus === "loading"}
                label={t("form:search_camel_label_CategoryId")}
                placeholder={t("form:search_camel_placeholder_CategoryId")}
                validateStatus={false}
                allowClear
              >
                {camelCategoryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-category-list-item-${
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
                name="CamelAge"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelAgeListStatus === "loading"}
                label={t("form:search_camel_label_CamelAgeId")}
                placeholder={t("form:search_camel_placeholder_CamelAgeId")}
              >
                {camelAgeList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-age-list-item-${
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
                name="Gender"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelGenderListStatus === "loading"}
                label={t("form:search_camel_label_Gender")}
                placeholder={t("form:search_camel_placeholder_Gender")}
              >
                {camelGenderList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-gender-list-item-${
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
                name="RegistrationDate"
                component={Inputs.Datepicker}
                label={t("form:search_camel_label_RegistrationDate")}
                placeholder={t(
                  "form:search_camel_placeholder_RegistrationDate"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="CamelStatus"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelStatusListStatus === "loading"}
                label={t("form:search_camel_label_CamelStatus")}
                validateStatus={false}
                placeholder={t("form:search_camel_placeholder_CamelStatus")}
                allowClear
              >
                {camelStatusList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-gender-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
              <SwitchWrapper>
                <Label>{t("form:search_camel_label_Status")}</Label>
                <Switch
                  checkedChildren={t("form:switch_checked_active")}
                  unCheckedChildren={t("form:switch_unchecked_inactive")}
                  defaultChecked={values?.IsActive === "True"}
                  checked={values?.IsActive === "True"}
                  onChange={() => {
                    if (values?.IsActive === "True") {
                      setFieldValue("IsActive", "False");
                    } else {
                      setFieldValue("IsActive", "True");
                    }
                  }}
                />
              </SwitchWrapper>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
              <SwitchWrapper>
                <Label>{t("form:search_camel_label_CamelBanned")}</Label>
                <Switch
                  checkedChildren={t("form:switch_checked_yes")}
                  unCheckedChildren={t("form:switch_unchecked_no")}
                  defaultChecked={values?.IsCamelBanned === "True"}
                  checked={values?.IsCamelBanned === "True"}
                  onChange={() => {
                    if (values?.IsCamelBanned === "True") {
                      setFieldValue("IsCamelBanned", "False");
                    } else {
                      setFieldValue("IsCamelBanned", "True");
                    }
                  }}
                />
              </SwitchWrapper>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
              <SwitchWrapper>
                <Label>{t("form:search_camel_label_OwnerBanned")}</Label>
                <Switch
                  checkedChildren={t("form:switch_checked_yes")}
                  unCheckedChildren={t("form:switch_unchecked_no")}
                  defaultChecked={values?.IsOwnerBanned === "True"}
                  checked={values?.IsOwnerBanned === "True"}
                  onChange={() => {
                    if (values?.IsOwnerBanned === "True") {
                      setFieldValue("IsOwnerBanned", "False");
                    } else {
                      setFieldValue("IsOwnerBanned", "True");
                    }
                  }}
                />
              </SwitchWrapper>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
              <SwitchWrapper>
                <Label>{t("form:search_camel_label_TrainerBanned")}</Label>
                <Switch
                  checkedChildren={t("form:switch_checked_yes")}
                  unCheckedChildren={t("form:switch_unchecked_no")}
                  defaultChecked={values?.IsTrainerBanned === "True"}
                  checked={values?.IsTrainerBanned === "True"}
                  onChange={() => {
                    if (values?.IsTrainerBanned === "True") {
                      setFieldValue("IsTrainerBanned", "False");
                    } else {
                      setFieldValue("IsTrainerBanned", "True");
                    }
                  }}
                />
              </SwitchWrapper>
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
  );
}

export default SearchCamelForm;
