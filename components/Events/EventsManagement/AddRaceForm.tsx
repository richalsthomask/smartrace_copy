import { useRouter } from "next/router";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  createRaces,
  getRaceByEvent,
  updateRaces,
} from "../../../store/slices/eventsSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { Formik } from "formik";
import dayjs from "dayjs";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import * as Yup from "yup";
import Buttons from "../../Buttons";
import { FormLoader } from "../../Loaders";

function AddRaceForm({
  setCurrentPage,
  selectedEvent,
  raceViewMode,
}: {
  setCurrentPage: any;
  selectedEvent: any;
  raceViewMode: any;
}) {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    camelAgeList,
    camelAgeListStatus,
    raceCategoryList,
    raceCategoryListStatus,
    raceTrackList,
    raceTrackListStatus,
    raceTimingList,
    raceTimingListStatus,
  } = useSelector((state: any) => state.common);
  const { raceDetail, raceDetailStatus } = useSelector(
    (state: any) => state.events
  );

  const raceSchema = Yup.object().shape({
    RaceNameA: Yup.string()
      .required(() => t("validation:races_RaceNameA_required"))
      .nullable(),
    RaceNameE: Yup.string()
      .required(() => t("validation:races_RaceNameE_required"))
      .nullable(),
    RegStartDate: Yup.string()
      .required(() => t("validation:races_RegStartDate_required"))
      .nullable(),
    RegEndDate: Yup.string()
      .required(() => t("validation:races_RegEndDate_required"))
      .nullable(),
    Age: Yup.string().required(() => t("validation:races_Age_required")),
    RaceExecutiondate: Yup.string().required(() =>
      t("validation:races_RaceExecutiondate_required")
    ),
    Timing: Yup.string().required(() => t("validation:races_Timing_required")),
    Distance: Yup.string().required(() =>
      t("validation:races_Distance_required")
    ),
    FineAmount: Yup.number()
      .required(() => t("validation:races_FineAmount_required"))
      .typeError(() => t("validation:races_FineAmount_type")),
    NumberOfWinners: Yup.number()
      .nullable()
      .transform((value, originalValue) =>
        originalValue === "" ? null : value
      )
      .typeError(() => t("validation:races_NumberOfWinners_type")),
    NeckNumberStart: Yup.number()
      .nullable()
      .transform((value, originalValue) =>
        originalValue === "" ? null : value
      )
      .typeError(() => t("validation:races_NeckNumberStart_type")),
    MinimumRequiredRegistartion: Yup.number()
      .nullable()
      .transform((value, originalValue) =>
        originalValue === "" ? null : value
      )
      .typeError(() => t("validation:races_MinimumRequiredRegistartion_type")),
    TrackId: Yup.string().required(() =>
      t("validation:races_TrackId_required")
    ),
    Category: Yup.string().required(() =>
      t("validation:races_Category_required")
    ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createRaces(data) as any);
    setSubmitting(false);
    if (createRaces.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:races_created_successfully"),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
      setCurrentPage(1);
      dispatch(
        getRaceByEvent({
          beginIndex: 0,
          endIndex: 9,
          eventId: selectedEvent?.Id,
        }) as any
      );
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
    const resultAction = await dispatch(updateRaces(data) as any);
    setSubmitting(false);
    if (updateRaces.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:races_updated_successfully"),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
      dispatch(
        getRaceByEvent({
          beginIndex: 0,
          endIndex: 9,
          eventId: selectedEvent?.Id,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return raceDetailStatus === "loading" ? (
    <FormLoader />
  ) : (
    <Formik
      initialValues={{
        RaceNameA: raceDetail ? raceDetail?.RaceNameA : "",
        RaceNameE: raceDetail ? raceDetail?.RaceNameE : "",
        RegStartDate: raceDetail ? dayjs(raceDetail?.RegStartDate) : "",
        RegEndDate: raceDetail ? dayjs(raceDetail?.RegEndDate) : "",
        RaceExecutiondate: raceDetail
          ? dayjs(raceDetail?.RaceExecutiondate)
          : "",
        Age: raceDetail ? raceDetail?.Age : null,
        Category: raceDetail ? raceDetail?.Category : null,
        TrackId: raceDetail ? raceDetail?.TrackId : null,
        Timing: raceDetail ? raceDetail?.Timing : null,
        NumberOfWinners: raceDetail ? raceDetail?.NumberOfWinners : "",
        NeckNumberStart: raceDetail ? raceDetail?.NeckNumberStart : "",
        MinimumRequiredRegistartion: raceDetail
          ? raceDetail?.MinimumRequiredRegistartion
          : 0,
        FineAmount: raceDetail ? raceDetail?.FineAmount : "",
        Distance: raceDetail ? raceDetail?.Distance : "",
      }}
      enableReinitialize={raceDetail}
      validationSchema={raceSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = raceDetail
          ? {
              ...data,
              RegStartDate: dayjs(data.RegStartDate).format("YYYY-MM-DD"),
              RegEndDate: dayjs(data.RegEndDate).format("YYYY-MM-DD"),
              RaceExecutiondate: dayjs(data.RaceExecutiondate).format(
                "YYYY-MM-DD"
              ),
              EventId: selectedEvent?.Id,
              Id: raceDetail?.Id,
            }
          : {
              ...data,
              RegStartDate: dayjs(data.RegStartDate).format("YYYY-MM-DD"),
              RegEndDate: dayjs(data.RegEndDate).format("YYYY-MM-DD"),
              RaceExecutiondate: dayjs(data.RaceExecutiondate).format(
                "YYYY-MM-DD"
              ),
              EventId: selectedEvent?.Id,
            };
        raceDetail
          ? updateData(payload, setErrors, resetForm, setSubmitting)
          : saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting, setFieldValue, values, errors }) => (
        <Form layout="vertical" autoComplete="off" disabled={raceViewMode}>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="RaceNameA"
                label={t("form:races_label_RaceNameA")}
                placeholder={t("form:races_placeholder_RaceNameA")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="RaceNameE"
                label={t("form:races_label_RaceNameE")}
                placeholder={t("form:races_placeholder_RaceNameE")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="RegStartDate"
                component={Inputs.Datepicker}
                label={t("form:races_label_RegStartDate")}
                placeholder={t("form:races_placeholder_RegStartDate")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="RegEndDate"
                component={Inputs.Datepicker}
                label={t("form:races_label_RegEndDate")}
                placeholder={t("form:races_placeholder_RegEndDate")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Age"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelAgeListStatus === "loading"}
                label={t("form:races_label_Age")}
                placeholder={t("form:races_placeholder_Age")}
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
                name="TrackId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={raceTrackListStatus === "loading"}
                label={t("form:races_label_TrackId")}
                placeholder={t("form:races_placeholder_TrackId")}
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
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Category"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={raceCategoryListStatus === "loading"}
                label={t("form:races_label_Category")}
                placeholder={t("form:races_placeholder_Category")}
              >
                {raceCategoryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`race-category-list-item-${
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
                name="RaceExecutiondate"
                component={Inputs.Datepicker}
                label={t("form:races_label_RaceExecutiondate")}
                placeholder={t("form:races_placeholder_RaceExecutiondate")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="Distance"
                label={t("form:races_label_Distance")}
                placeholder={t("form:races_placeholder_Distance")}
                children={undefined}
                submitButton={undefined}
                maxLength="3"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Timing"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={raceTimingListStatus === "loading"}
                label={t("form:races_label_Timing")}
                placeholder={t("form:races_placeholder_Timing")}
              >
                {raceTimingList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`race-timing-list-item-${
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
                component={Inputs.Input}
                name="NumberOfWinners"
                label={t("form:races_label_NumberOfWinners")}
                placeholder={t("form:races_placeholder_NumberOfWinners")}
                children={undefined}
                submitButton={undefined}
                maxLength="1"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="NeckNumberStart"
                label={t("form:races_label_NeckNumberStart")}
                placeholder={t("form:races_placeholder_NeckNumberStart")}
                children={undefined}
                submitButton={undefined}
                maxLength="2"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="MinimumRequiredRegistartion"
                label={t("form:races_label_MinimumRequiredRegistartion")}
                placeholder={t(
                  "form:races_placeholder_MinimumRequiredRegistartion"
                )}
                children={undefined}
                submitButton={undefined}
                maxLength="2"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="FineAmount"
                label={t("form:races_label_FineAmount")}
                placeholder={t("form:races_placeholder_FineAmount")}
                children={undefined}
                submitButton={undefined}
                maxLength="5"
              />
            </Col>
          </Row>
          <Divider />
          {raceViewMode ? null : (
            <Row justify="end">
              <Col>
                <Space>
                  <Buttons.Button
                    filled={false}
                    onClick={() => {
                      dispatch(formModalTwoToggler(false));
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
          )}
        </Form>
      )}
    </Formik>
  );
}

export default AddRaceForm;
