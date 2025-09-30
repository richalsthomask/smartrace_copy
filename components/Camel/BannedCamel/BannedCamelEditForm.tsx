import * as Yup from "yup";
import moment from "moment";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { useRouter } from "next/router";
import React, { Fragment, useCallback, useEffect, useState } from "react";
import FormField from "../../FormField";
import { useTranslation } from "react-i18next";
import { CamelDetailsLoader } from "../../Loaders";
import { useDispatch, useSelector } from "react-redux";
import { CamelDetails, DetailItem, Label, Value } from "../style";
import {
  formModalTwoToggler,
  getBanTransactionReason,
  getCamelSearchList,
  resetCamelSearchList,
} from "../../../store/slices/commonSlice";
import { Col, Form, Row, Space, Select as SelectOption, Divider } from "antd";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  resetCamel,
  updateBanTransaction,
} from "../../../store/slices/bannedCamelSlice";
import dayjs from "dayjs";
import ReadOnlyTextField from "../../ReadOnlyTextField";
import { ENDINDEX } from "../../../lib/constants";
import { getCamelDetailById } from "../../../store/slices/camelSlice";
import { debounce } from "lodash";

function BannedCamelEditForm() {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState<string | null>(null);

  const { bannedCamel, bannedCamelFetchingStatus } = useSelector(
    (state: any) => state.bannedCamel
  );
  const {
    banTransactionReasonListStatus,
    banTransactionReasonList,
    camelsList,
    camelListStatus,
  } = useSelector((state: any) => state.common);

  useEffect(() => {
    if (bannedCamel && bannedCamelFetchingStatus === "succeeded") {
      handleCamelSearch(bannedCamel?.MicrochipNumber);
    }
  }, [bannedCamel, bannedCamelFetchingStatus]);

  const bannedCamelSchema = Yup.object().shape({
    PeriodFrom: Yup.string().required(() =>
      t("validation:banned_camel_PeriodFrom_required")
    ),
    PeriodTo: Yup.string()
      .required(() => t("validation:banned_camel_PeriodTo_required"))
      .test(
        "is-after-periodFrom",
        () => t("validation:banned_camel_PeriodTo_after_PeriodFrom"),
        function (value) {
          const { PeriodFrom } = this.parent;
          return moment(value).isAfter(moment(PeriodFrom));
        }
      ),
  });

  const updateData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateBanTransaction(data) as any);
    setSubmitting(false);
    if (updateBanTransaction.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:self_training_new_self_train_created_successfully"
          ),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
      dispatch(resetCamel());
      dispatch(resetCamelSearchList({}));
    } else {
      setErrors(resultAction?.payload);
    }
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

  return (
    <Fragment>
      {bannedCamelFetchingStatus === "loading" ? (
        <CamelDetails>
          <CamelDetailsLoader />
        </CamelDetails>
      ) : bannedCamel ? (
        <Fragment>
          <Divider />
          <Formik
            initialValues={{
              CamelId:
                camelsList?.length > 0 && bannedCamel
                  ? bannedCamel?.CamelId
                  : null,
              PeriodFrom: bannedCamel ? dayjs(bannedCamel?.PeriodFrom) : "",
              PeriodTo: bannedCamel
                ? bannedCamel?.PeriodTo
                  ? dayjs(bannedCamel?.PeriodTo)
                  : null
                : "",
              BanReasonDescription: bannedCamel
                ? bannedCamel?.BanReasonDescription
                : "",
              BanReason: bannedCamel ? bannedCamel?.BanReason : null,
            }}
            validationSchema={bannedCamelSchema}
            enableReinitialize={bannedCamel}
            onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
              const payload = {
                ...data,
                CamelId: bannedCamel?.CamelId,
                Id: bannedCamel?.Id,
                PeriodFrom: dayjs(data?.PeriodFrom).format("YYYY-MM-DD"),
                PeriodTo: dayjs(data?.PeriodTo).format("YYYY-MM-DD"),
              };
              updateData(payload, setErrors, resetForm, setSubmitting);
            }}
          >
            {({
              submitForm,
              resetForm,
              setFieldValue,
              values,
              isSubmitting,
            }) => (
              <Form layout="vertical" autoComplete="off">
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      showSearch
                      isSearchable
                      onSelect={(value: any) => {
                        dispatch(
                          getCamelDetailById({
                            camelId: value,
                          }) as any
                        );
                        dispatch(getBanTransactionReason({}) as any);
                      }}
                      name="CamelId"
                      validateStatus={false}
                      allowClear
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      onSearch={handleCamelSearch}
                      onPopupScroll={handleCamelPopupScroll}
                      onSearchClick={handleCamelSearchClick}
                      loading={camelListStatus === "loading"}
                      label={t(
                        "common:select_participant_and_camel_label_camel"
                      )}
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
                  <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("common:age_check_details_micropchipNumber")}
                      value={bannedCamel?.MicrochipNumber || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("common:breed_check_details_ParticipantNumber")}
                      value={bannedCamel?.DisplayParticipantNumber || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("common:age_check_details_Participant")}
                      value={
                        locale === "ar"
                          ? bannedCamel?.ParticipantNameA || "-"
                          : bannedCamel?.ParticipantNameE || "-"
                      }
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("common:breed_check_details_trainer_number")}
                      value={bannedCamel?.DisplayTrainerNumber || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("common:breed_check_details_trainer_name")}
                      value={
                        locale === "ar"
                          ? bannedCamel?.TrainerNameA || "-"
                          : bannedCamel?.TrainerNameE || "-"
                      }
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("common:self_training_camel_details_label_Age")}
                      value={bannedCamel?.AgeName || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t(
                        "common:self_training_camel_details_label_Category"
                      )}
                      value={bannedCamel?.CamelCategoryName || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t("common:banned_camel_details_GenderName")}
                      value={bannedCamel?.GenderName || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <ReadOnlyTextField
                      label={t(
                        "common:breed_check_details_ParticipantIdNumber"
                      )}
                      value={bannedCamel?.ParticipantIdNumber || "-"}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                    <FormField
                      format="DD/MM/YYYY"
                      name="PeriodFrom"
                      component={Inputs.Datepicker}
                      label={t("form:banned_camel_label_PeriodFrom")}
                      placeholder={t(
                        "form:banned_camel_placeholder_PeriodFrom"
                      )}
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
                      {banTransactionReasonList?.map(
                        (item: any, index: any) => (
                          <SelectOption.Option
                            key={`camel-gender-list-item-${
                              item?.id + "-" + item?.name + index
                            }`}
                            value={item?.id}
                          >
                            {locale === "ar"
                              ? item?.arabicName
                              : item?.englishName}
                          </SelectOption.Option>
                        )
                      )}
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
                          dispatch(formModalTwoToggler(false));
                          dispatch(resetCamel());
                          dispatch(resetCamelSearchList({}));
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
        </Fragment>
      ) : null}
    </Fragment>
  );
}

export default BannedCamelEditForm;
