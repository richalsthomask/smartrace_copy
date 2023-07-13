import * as Yup from "yup";
import moment from "moment";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import FormField from "../../FormField";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { ENDINDEX } from "../../../lib/constants";
import React, { Fragment, useState } from "react";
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
} from "../../../store/slices/commonSlice";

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
    setTimeout(async () => {
      await dispatch(
        getCamelSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 1000);
    setSearchText(value);
    // Call your API with the search text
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
          message: t(
            "common:self_training_new_self_train_created_successfully"
          ),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(resetCamel());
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
          <Form>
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
                  label={t("common:select_participant_and_camel_label_camel")}
                  placeholder={t(
                    "common:select_participant_and_camel_placeholder_camel"
                  )}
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
        <CamelDetails>
          <DetailItem>
            <Label>
              {t("common:banned_camel_details_label_MicrochipNumber")}
            </Label>
            <Value>{camel?.MicrochipNumber || "-"}</Value>
          </DetailItem>
          <DetailItem>
            <Label>
              {t("common:self_training_camel_details_label_CamelName")}
            </Label>
            <Value>
              {locale === "ar"
                ? camel?.CamelNameA || "-"
                : camel?.CamelNameE || "-"}
            </Value>
          </DetailItem>
          <DetailItem>
            <Label>{t("common:self_training_camel_details_label_Age")}</Label>
            <Value>{camel?.AgeName || "-"}</Value>
          </DetailItem>
          <DetailItem>
            <Label>{t("common:banned_camel_details_label_GenderName")}</Label>
            <Value>{camel?.GenderName || "-"}</Value>
          </DetailItem>
          <DetailItem>
            <Label>
              {t("common:self_training_camel_details_label_Category")}
            </Label>
            <Value>{camel?.CamelCategoryName || "-"}</Value>
          </DetailItem>
          <DetailItem>
            <Label>
              {t("common:self_training_camel_details_label_ParticipantNumber")}
            </Label>
            <Value>{camel?.ParticipantNumber || "-"}</Value>
          </DetailItem>
          <DetailItem>
            <Label>
              {t("common:self_training_camel_details_label_ParticipantName")}
            </Label>
            <Value>
              {locale === "ar"
                ? camel?.ParticipantA || "-"
                : camel?.ParticipantE || "-"}
            </Value>
          </DetailItem>
          <DetailItem>
            <Label>
              {t("common:self_training_camel_details_label_TrainerNumber")}
            </Label>
            <Value>{camel?.TrainerNumber || "-"}</Value>
          </DetailItem>
          <DetailItem>
            <Label>
              {t("common:self_training_camel_details_label_TrainerName")}
            </Label>
            <Value>
              {locale === "ar"
                ? camel?.TrainerNameA || "-"
                : camel?.TrainerNameA || "-"}
            </Value>
          </DetailItem>
        </CamelDetails>
      ) : null}
      {camel ? (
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
              CamelId: camel?.Id,
              PeriodFrom: moment(data?.PeriodFrom).format("DD/MM/YYYY"),
              PeriodTo: moment(data?.PeriodTo).format("DD/MM/YYYY"),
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
                    validateStatus={false}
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
                        {item?.name}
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
