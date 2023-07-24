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
  resetTarsisSchedule,
  updateTarsisSchedule,
} from "../../../store/slices/tarsisAppointmentSlice";
import { FormLoaderTwo } from "../../Loaders";

function ScheduleForm() {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const tarsisScheduleSchema = Yup.object().shape({
    ScheduleDate: Yup.string()
      .required(() => t("validation:tarsis_schedule_ScheduleDate_required"))
      .nullable(),
    StartTime: Yup.string()
      .required(() => t("validation:tarsis_schedule_StartTime_required"))
      .nullable(),
    EndTime: Yup.string()
      .required(() => t("validation:tarsis_schedule_EndTime_required"))
      .nullable(),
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
    } else {
      setErrors(resultAction?.payload);
    }
  };

  console.log("selected allowed ages", selectedAllowedAges);

  return tarsisScheduleFetchingStatus === "loading" ? (
    <FormLoaderTwo />
  ) : (
    <Formik
      initialValues={{
        ScheduleDate: tarsisSchedule
          ? moment(tarsisSchedule?.ScheduleDate)
          : "",
        ScheduleDescription: tarsisSchedule
          ? tarsisSchedule?.ScheduleDescription
          : "",
        StartTime: tarsisSchedule
          ? moment(
              moment().format("YYYY-MM-DD") + " " + tarsisSchedule?.StartTime
            )
          : "",
        EndTime: tarsisSchedule
          ? moment(
              moment().format("YYYY-MM-DD") + " " + tarsisSchedule?.EndTime
            )
          : "",
        Amount: tarsisSchedule ? tarsisSchedule?.Amount : "",
        LocationId: tarsisSchedule ? tarsisSchedule?.Location?.Id : null,
        AllowedAges: tarsisSchedule ? tarsisSchedule?.AllowedAges : "",
      }}
      enableReinitialize={tarsisSchedule}
      validationSchema={tarsisScheduleSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        console.log("data", data);
        const payload = {
          ...data,
          ScheduleDate: moment(data?.ScheduleDate).format("YYYY-MM-DD"),
          StartTime: moment(data?.StartTime).format("HH:mm:ss"),
          EndTime: moment(data?.EndTime).format("HH:mm:ss"),
          AllowedAges: _.join(selectedAllowedAges, ";"),
        };
        console.log("payload", payload);
        // return;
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
                validateStatus={false}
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
                      console.log("selectedAllowedAges", selectedAllowedAges);
                      if (_.includes(selectedAllowedAges, age?.id)) {
                        console.log(
                          "selectedAllowedAges 2",
                          selectedAllowedAges
                        );
                        const temp = [...selectedAllowedAges];
                        _.remove(temp, (item: any) => item == age?.id);
                        setSelectedAllowedAges(temp);
                      } else {
                        console.log(
                          "selectedAllowedAges 3  ",
                          selectedAllowedAges
                        );
                        setSelectedAllowedAges([
                          ...selectedAllowedAges,
                          age?.id,
                        ]);
                      }
                    }}
                  >
                    {age?.name}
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
