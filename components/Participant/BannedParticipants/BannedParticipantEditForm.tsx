import { Formik } from "formik";
import React, { Fragment, useCallback, useState } from "react";
import {
  formModalToggler,
  formModalTwoToggler,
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
import {
  resetParticipant,
  updateBanTransaction,
} from "../../../store/slices/bannedParticipantSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import dayjs from "dayjs";
import ReadOnlyTextField from "../../ReadOnlyTextField";

function BannedParticipantEditForm({ fetchData }: { fetchData: () => void }) {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { banTransactionReasonListStatus, banTransactionReasonList } =
    useSelector((state: any) => state.common);
  const { participant, participantFetchingStatus } = useSelector(
    (state: any) => state.participant
  );
  const { bannedParticipantFetchingStatus, bannedParticipant } = useSelector(
    (state: any) => state.bannedParticipant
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

  const saveData = async (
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
            "common:banned_participant_edit_baneed_participant_updated_successfully"
          ),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
      dispatch(resetParticipant());
      fetchData();
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Fragment>
      {bannedParticipantFetchingStatus === "loading" ? (
        <ParticipantDetails>
          <ParticipantDetailsLoader />
        </ParticipantDetails>
      ) : bannedParticipant ? (
        <Formik
          initialValues={{
            PeriodFrom: bannedParticipant
              ? bannedParticipant?.PeriodFrom
                ? dayjs(bannedParticipant.PeriodFrom)
                : null
              : null,
            PeriodTo: bannedParticipant
              ? bannedParticipant?.PeriodTo
                ? dayjs(bannedParticipant.PeriodTo)
                : null
              : null,
            BanReasonDescription: bannedParticipant
              ? bannedParticipant?.BanReasonDescription !== ""
                ? bannedParticipant.BanReasonDescription
                : ""
              : "",
            BanReason: bannedParticipant
              ? bannedParticipant?.BanReason
                ? bannedParticipant.BanReason
                : null
              : null,
          }}
          validationSchema={bannedCamelSchema}
          enableReinitialize
          onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
            const payload = {
              ...data,
              Id: bannedParticipant?.Id,
              ParticipantId: bannedParticipant?.ParticipantId,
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
                    label={t("common:breed_check_details_ParticipantNumber")}
                    value={bannedParticipant?.DisplayParticipantNumber || "-"}
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t("common:age_check_details_Participant")}
                    value={
                      locale === "ar"
                        ? bannedParticipant?.ParticipantNameA || "-"
                        : bannedParticipant?.ParticipantNameE || "-"
                    }
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <ReadOnlyTextField
                    label={t(
                      "common:banned_participant_details_label_NationalityName"
                    )}
                    value={bannedParticipant?.NationalityName || "-"}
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
                        dispatch(formModalTwoToggler(false));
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

export default BannedParticipantEditForm;
