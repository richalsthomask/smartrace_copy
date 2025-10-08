import { Formik } from "formik";
import React, { Fragment, useCallback, useState } from "react";
import {
  getParticipantsDetailById,
  resetParticipant,
} from "../../../store/slices/participantSlice";
import {
  formModalToggler,
  getBanTransactionReason,
  getParticipantSearchList,
  resetParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import { ENDINDEX } from "../../../lib/constants";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { DetailItem, Label, ParticipantDetails, Value } from "../style";
import { ParticipantDetailsLoader } from "../../Loaders";
import Buttons from "../../Buttons";
import * as Yup from "yup";
import moment from "moment";
import { createBanParticipant } from "../../../store/slices/bannedParticipantSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import dayjs from "dayjs";
import ReadOnlyTextField from "../../ReadOnlyTextField";
import { debounce } from "lodash";

function BannedParticipantForm() {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState<string | null>(null);

  const {
    participantsList,
    participantListStatus,
    banTransactionReasonListStatus,
    banTransactionReasonList,
  } = useSelector((state: any) => state.common);
  const { participant, participantFetchingStatus } = useSelector(
    (state: any) => state.participant
  );

  const bannedCamelSchema = Yup.object().shape({
    BanReason: Yup.string().required(() =>
      t("validation:banned_camel_BanReason_required")
    ),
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

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createBanParticipant(data) as any);
    setSubmitting(false);
    if (createBanParticipant.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:banned_participant_new_baneed_participant_created_successfully"
          ),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(resetParticipant());
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Fragment>
      <Formik
        initialValues={{
          participantId: null,
        }}
        onSubmit={(data) => {
          dispatch(
            getParticipantsDetailById({
              participantId: data?.participantId,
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
                  name="participantId"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  onSearch={handleParticipantSearch}
                  onPopupScroll={handleParticipantPopupScroll}
                  onSearchClick={handleParticipantSearchClick}
                  loading={participantListStatus === "loading"}
                  label={t(
                    "common:select_participant_and_camel_label_participant"
                  )}
                  placeholder={t(
                    "common:select_participant_and_camel_placeholder_participant"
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
            </Row>
          </Form>
        )}
      </Formik>
      {participantFetchingStatus === "loading" ? (
        <ParticipantDetails>
          <ParticipantDetailsLoader />
        </ParticipantDetails>
      ) : participant ? (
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
              ParticipantId: participant?.Id,
              PeriodFrom: dayjs(data?.PeriodFrom).format("DD/MM/YYYY"),
              PeriodTo: dayjs(data?.PeriodTo).format("DD/MM/YYYY"),
              BanTransactionType: 1,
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
                    label={t("common:breed_check_details_ParticipantNumber")}
                    value={participant?.DisplayParticipantNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_Participant")}
                    value={
                      locale === "ar"
                        ? participant?.ParticipantNameA || "-"
                        : participant?.ParticipantNameE || "-"
                    }
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t(
                      "common:banned_participant_details_label_NationalityName"
                    )}
                    value={participant?.NationalityName || "-"}
                  />
                </Col>
              </Row>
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
                    // validateStatus={false}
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
                        dispatch(resetParticipant());
                        dispatch(resetParticipantSearchList({}));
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

export default BannedParticipantForm;
