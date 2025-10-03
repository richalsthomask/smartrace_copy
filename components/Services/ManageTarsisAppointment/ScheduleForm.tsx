import { Formik } from "formik";
import moment from "moment";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { Col, Divider, Form, Row, Space, Select as SelectOption } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import _ from "lodash";
import { ScheduleFormCamelAgeButtonContainer } from "../style";
import {
  createNewTarsisSchedule,
  getTarsisList,
  resetTarsisSchedule,
  updateTarsisSchedule,
} from "../../../store/slices/tarsisAppointmentSlice";
import { FormLoaderTwo } from "../../Loaders";
import dayjs from "dayjs";
import { ENDINDEX } from "../../../lib/constants";

function ScheduleForm({
  selectedTarsisStatusName,
}: {
  selectedTarsisStatusName: any;
}) {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const tarsisScheduleSchema = Yup.object().shape({
    ScheduleDate: Yup.string()
      .required(() => t("validation:tarsis_schedule_ScheduleDate_required"))
      .test(
        "is-future-date",
        () => t("common:past_dates_not_allowed"),
        function (value) {
          if (!value) return false;
          const selectedDate = dayjs(value);
          const today = dayjs().startOf("day");
          return selectedDate.isAfter(today) || selectedDate.isSame(today);
        }
      )
      .nullable(),
    LocationId: Yup.string().required(() =>
      t("validation:tarsis_schedule_LocationId_required")
    ),
    ScheduleDescription: Yup.string().required(() =>
      t("validation:tarsis_schedule_ScheduleDescription_required")
    ),
    StartTime: Yup.string()
      .required(() => t("validation:tarsis_schedule_StartTime_required"))
      .nullable(),
    EndTime: Yup.string()
      .required(() => t("validation:tarsis_schedule_EndTime_required"))
      .nullable(),
    Amount: Yup.number()
      .required(() => t("validation:tarsis_schedule_Amount_required"))
      .typeError(() => t("validation:tarsis_schedule_Amount_type")),
  });

  const [selectedAllowedAges, setSelectedAllowedAges] = useState<any>([]);

  const {
    tarsisSchedule,
    tarsisLocationList,
    tarsisScheduleFetchingStatus,
    tarsisLocationListFetchingStatus,
  } = useSelector((state: any) => state.tarsisAppointment);

  const { camelAgeList, camelAgeListStatus } = useSelector(
    (state: any) => state.common
  );

  useEffect(() => {
    if (tarsisSchedule && tarsisScheduleFetchingStatus === "succeeded") {
      const ids = _.split(tarsisSchedule?.AllowedAges, ";");
      const integerArray = ids.map((element) => parseInt(element));
      setSelectedAllowedAges(integerArray);
    }
  }, [tarsisSchedule, tarsisScheduleFetchingStatus]);

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createNewTarsisSchedule(data) as any);
    setSubmitting(false);
    if (createNewTarsisSchedule.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:tarsis_manage_schedule_new_schedule_created_successfully"
          ),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
      dispatch(
        getTarsisList({
          beginIndex: 0,
          endIndex: ENDINDEX,
          status: selectedTarsisStatusName,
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
    const resultAction = await dispatch(
      updateTarsisSchedule({ Id: tarsisSchedule?.Id, ...data }) as any
    );
    setSubmitting(false);
    if (updateTarsisSchedule.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:tarsis_manage_schedule_updated_successfully"),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
      dispatch(resetTarsisSchedule());
      dispatch(
        getTarsisList({
          beginIndex: 0,
          endIndex: ENDINDEX,
          status: selectedTarsisStatusName,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return tarsisScheduleFetchingStatus === "loading" ? (
    <FormLoaderTwo />
  ) : (
    <Formik
      initialValues={{
        ScheduleDate: tarsisSchedule ? dayjs(tarsisSchedule?.ScheduleDate) : "",
        ScheduleDescription: tarsisSchedule
          ? tarsisSchedule?.ScheduleDescription
          : "",
        StartTime: tarsisSchedule
          ? dayjs(
              moment().format("YYYY-MM-DD") + " " + tarsisSchedule?.StartTime
            )
          : "",
        EndTime: tarsisSchedule
          ? dayjs(moment().format("YYYY-MM-DD") + " " + tarsisSchedule?.EndTime)
          : "",
        Amount: tarsisSchedule ? tarsisSchedule?.Amount : "",
        LocationId: tarsisSchedule ? tarsisSchedule?.Location?.Id : null,
        AllowedAges: tarsisSchedule ? tarsisSchedule?.AllowedAges : "",
      }}
      enableReinitialize={tarsisSchedule}
      validationSchema={tarsisScheduleSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          LocationId: data.LocationId ? Number(data.LocationId) : null,
          ScheduleDate: dayjs(data?.ScheduleDate).format("YYYY-MM-DD"),
          StartTime: dayjs(data?.StartTime).format("HH:mm:ss"),
          EndTime: dayjs(data?.EndTime).format("HH:mm:ss"),
          AllowedAges: _.join(selectedAllowedAges, ";"),
        };
        tarsisSchedule
          ? updateData(payload, setErrors, resetForm, setSubmitting)
          : saveData(payload, setErrors, resetForm, setSubmitting);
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
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="LocationId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                label={t("form:tarsis_schedule_label_LocationId")}
                loading={tarsisLocationListFetchingStatus === "loading"}
                placeholder={t("form:tarsis_schedule_placeholder_LocationId")}
              >
                {tarsisLocationList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`tarsis-location-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {item?.name}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="ScheduleDescription"
                label={t("form:tarsis_schedule_label_ScheduleDescription")}
                placeholder={t(
                  "form:tarsis_schedule_placeholder_ScheduleDescription"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                format="DD/MM/YYYY"
                name="ScheduleDate"
                component={Inputs.Datepicker}
                label={t("form:tarsis_schedule_label_ScheduleDate")}
                placeholder={t("form:tarsis_schedule_placeholder_ScheduleDate")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                name="StartTime"
                component={Inputs.Timepicker}
                format="HH:mm"
                label={t("form:tarsis_schedule_label_StartTime")}
                placeholder={t("form:tarsis_schedule_placeholder_StartTime")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                name="EndTime"
                component={Inputs.Timepicker}
                format="HH:mm"
                label={t("form:tarsis_schedule_label_EndTime")}
                placeholder={t("form:tarsis_schedule_placeholder_EndTime")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="Amount"
                label={t("form:tarsis_schedule_label_Amount")}
                placeholder={t("form:tarsis_schedule_placeholder_Amount")}
                children={undefined}
                submitButton={undefined}
                maxLength="12"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <p style={{ marginBottom: "10px" }}>
                {t("form:tarsis_schedule_label_AllowedAges")}
              </p>
              <ScheduleFormCamelAgeButtonContainer>
                {_.map(camelAgeList, (age, index) => (
                  <Buttons.Button
                    key={`schedule-form-camel-age-list-item-${age?.id}-${index}`}
                    filled={_.includes(selectedAllowedAges, age?.id)}
                    onClick={() => {
                      if (_.includes(selectedAllowedAges, age?.id)) {
                        const temp = [...selectedAllowedAges];
                        _.remove(temp, (item: any) => item == age?.id);
                        setSelectedAllowedAges(temp);
                      } else {
                        setSelectedAllowedAges([
                          ...selectedAllowedAges,
                          age?.id,
                        ]);
                      }
                    }}
                  >
                    {locale === "ar" ? age?.arabicName : age?.englishName}
                  </Buttons.Button>
                ))}
              </ScheduleFormCamelAgeButtonContainer>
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
                    dispatch(resetTarsisSchedule());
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

export default ScheduleForm;
