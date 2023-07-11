import { Formik } from "formik";
import { useRouter } from "next/router";
import React, { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  getCamelDetailById,
  resetCamel,
} from "../../../store/slices/camelSlice";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import {
  formModalToggler,
  getCamelSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { CamelDetails, DetailItem, Label, Value } from "../style";
import { CamelDetailsLoader } from "../../Loaders";
import { getEventsListForRace } from "../../../store/slices/eventsSlice";
import Buttons from "../../Buttons";
import { createNewQualification } from "../../../store/slices/qualificationSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function QualificationForm() {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState<string | null>(null);

  const { camelsList, camelListStatus } = useSelector(
    (state: any) => state.common
  );
  const { eventListForRace, eventListForRaceStatus } = useSelector(
    (state: any) => state.events
  );
  const { camel, camelFetchingStatus } = useSelector(
    (state: any) => state.camel
  );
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
    const resultAction = await dispatch(createNewQualification(data) as any);
    setSubmitting(false);
    if (createNewQualification.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:qualification_new_qualification_created_successfully"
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
          dispatch(getEventsListForRace({}) as any);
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
            EventId: null,
          }}
          onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
            const payload = {
              ...data,
              CamelId: camel?.Id,
            };
            console.log("payload", payload);
            saveData(payload, setErrors, resetForm, setSubmitting);
          }}
        >
          {({ submitForm, resetForm, setFieldValue, values, isSubmitting }) => (
            <Form layout="vertical" autoComplete="off">
              <Row gutter={[16, 8]}>
                <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                  <FormField
                    showSearch
                    name="EventId"
                    validateStatus={false}
                    submitButton={undefined}
                    component={Inputs.Select}
                    optionFilterProp="children"
                    loading={eventListForRaceStatus === "loading"}
                    label={t("form:qualification_label_EventId")}
                    placeholder={t("form:qualification_placeholder_EventId")}
                  >
                    {eventListForRace?.map((item: any, index: any) => (
                      <SelectOption.Option
                        key={`events-for-race-list-item-${
                          item?.Id + "-" + item?.EventsNameA + index
                        }`}
                        value={item?.Id}
                      >
                        {locale === "ar"
                          ? item?.EventsNameA
                          : item?.EventsNameE}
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

export default QualificationForm;
