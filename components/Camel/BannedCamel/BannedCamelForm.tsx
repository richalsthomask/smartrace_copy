import * as Yup from "yup";
import moment from "moment";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import FormField from "../../FormField";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { ENDINDEX } from "../../../lib/constants";
import React, { Fragment, useCallback, useState } from "react";
import { CamelDetailsLoader } from "../../Loaders";
import { useDispatch, useSelector } from "react-redux";
import { CamelDetails, DetailItem, Label, Value } from "../style";
import { getCamelDetailById } from "../../../store/slices/camelSlice";
import { Col, Form, Row, Space, Select as SelectOption, Divider } from "antd";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  createBanTransaction,
  resetCamel,
} from "../../../store/slices/bannedCamelSlice";
import {
  formModalToggler,
  getBanTransactionReason,
  getCamelSearchList,
  resetCamelSearchList,
} from "../../../store/slices/commonSlice";
import dayjs from "dayjs";
import ReadOnlyTextField from "../../ReadOnlyTextField";
import { debounce } from "lodash";

function BannedCamelForm() {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState<string | null>(null);

  const {
    banTransactionReasonListStatus,
    banTransactionReasonList,
    camelsList,
    camelListStatus,
  } = useSelector((state: any) => state.common);
  const { camel, camelFetchingStatus } = useSelector(
    (state: any) => state.camel
  );

  const bannedCamelSchema = Yup.object().shape({
    PeriodFrom: Yup.string().required(() =>
      t("validation:banned_camel_PeriodFrom_required")
    ),
    BanReason: Yup.string().required(() =>
      t("validation:banned_camel_BanReason_required")
    ),
    PeriodTo: Yup.string()
      .required(() => t("validation:banned_camel_PeriodTo_required"))
      .test(
        "is-after-PeriodFrom",
        () => t("validation:banned_camel_PeriodTo_after_PeriodFrom"),
        function (value) {
          const { PeriodFrom } = this.parent;
          return moment(value).isAfter(moment(PeriodFrom));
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
    const resultAction = await dispatch(createBanTransaction(data) as any);
    setSubmitting(false);
    if (createBanTransaction.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:banned_camel_new_ban_created_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(resetCamel());
      dispatch(resetCamelSearchList({}));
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
          dispatch(getBanTransactionReason({}) as any);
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
            PeriodFrom: "",
            PeriodTo: "",
            BanReasonDescription: "",
            BanReason: null,
          }}
          validationSchema={bannedCamelSchema}
          onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
            const payload = {
              ...data,
              BanTransactionType: 2,
              CamelId: camel?.Id,
              PeriodFrom: dayjs(data?.PeriodFrom).format("YYYY-MM-DD"),
              PeriodTo: dayjs(data?.PeriodTo).format("YYYY-MM-DD"),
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
              <Row gutter={[16, 8]}>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_micropchipNumber")}
                    value={camel?.MicrochipNumber || "-"}
                  />
                </Col>
              </Row>
              <Row gutter={[16, 8]}>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:breed_check_details_ParticipantNumber")}
                    value={camel?.DisplayParticipantNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_Participant")}
                    value={
                      locale === "ar"
                        ? camel?.ParticipantA || "-"
                        : camel?.ParticipantE || "-"
                    }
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
                    label={t("common:breed_check_details_trainer_name")}
                    value={
                      locale === "ar"
                        ? camel?.TrainerNameA || "-"
                        : camel?.TrainerNameE || "-"
                    }
                  />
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
                    label={t("common:banned_camel_details_GenderName")}
                    value={camel?.GenderName || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:breed_check_details_ParticipantIdNumber")}
                    value={camel?.ParticipantIdNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <FormField
                    format="DD/MM/YYYY"
                    name="PeriodFrom"
                    component={Inputs.Datepicker}
                    label={t("form:banned_camel_label_PeriodFrom")}
                    placeholder={t("form:banned_camel_placeholder_PeriodFrom")}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <FormField
                    format="DD/MM/YYYY"
                    name="PeriodTo"
                    component={Inputs.Datepicker}
                    label={t("form:banned_camel_label_PeriodTo")}
                    placeholder={t("form:banned_camel_placeholder_PeriodTo")}
                    children={undefined}
                    submitButton={undefined}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <FormField
                    showSearch
                    name="BanReason"
                    submitButton={undefined}
                    component={Inputs.Select}
                    optionFilterProp="children"
                    allowClear
                    loading={banTransactionReasonListStatus === "loading"}
                    label={t("form:banned_camel_label_BanReason")}
                    placeholder={t("form:banned_camel_placeholder_BanReason")}
                  >
                    {banTransactionReasonList?.map((item: any, index: any) => (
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
                    component={Inputs.TextArea}
                    name="BanReasonDescription"
                    label={t("form:banned_camel_label_BanReasonDescription")}
                    placeholder={t(
                      "form:banned_camel_placeholder_BanReasonDescription"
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
                        dispatch(formModalToggler(false));
                        dispatch(resetCamel());
                        dispatch(resetCamelSearchList({}));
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

export default BannedCamelForm;
