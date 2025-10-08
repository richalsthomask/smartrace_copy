import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  getEventsListForRace,
  getRaceListByEvent,
  getRoundListByRace,
} from "../../../store/slices/eventsSlice";
import { Formik } from "formik";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { formModalToggler } from "../../../store/slices/commonSlice";
import {
  createVideo,
  getVideoList,
  setSelectedVideo,
  updateVideo,
} from "../../../store/slices/videoSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import Buttons from "../../Buttons";
import dayjs from "dayjs";
import moment from "moment";
import * as Yup from "yup";

function AddVideoForm() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { selectedVideo } = useSelector((state: any) => state.video);

  useEffect(() => {
    dispatch(getEventsListForRace({}) as any);
  }, [dispatch]);

  useEffect(() => {
    if (selectedVideo) {
      dispatch(getRaceListByEvent({ eventId: selectedVideo?.EventId }) as any);
      dispatch(getRoundListByRace({ raceId: selectedVideo?.RaceId }) as any);
    }
  }, [selectedVideo]);

  const {
    eventListForRace,
    eventListForRaceStatus,
    raceListByEvent,
    raceListByEventStatus,
    roundListByRace,
    roundListByRaceStatus,
  } = useSelector((state: any) => state.events);

  const validationSchema = Yup.object().shape({
    EventId: Yup.number().required(() =>
      t("validation:trophy_qualification_EventId_required")
    ),
    VideoURL: Yup.string().required(() =>
      t("validation:trophy_qualification_VideoURL_required")
    ),
    VideoDecsription: Yup.string().required(() =>
      t("validation:trophy_qualification_VideoDecsription_required")
    ),
    RaceId: Yup.number()
      .typeError(() => t("validation:trophy_qualification_RaceId_required"))
      .required(() => t("validation:trophy_qualification_RaceId_required"))
      .test(
        "non-null",
        () => t("validation:trophy_qualification_RaceId_required"),
        (value) => value !== null && value !== undefined
      ),

    RoundId: Yup.number()
      .typeError(() => t("validation:trophy_qualification_RoundId_required"))
      .required(() => t("validation:trophy_qualification_RoundId_required"))
      .test(
        "non-null",
        () => t("validation:trophy_qualification_RoundId_required"),
        (value) => value !== null && value !== undefined
      ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createVideo(data) as any);
    setSubmitting(false);
    if (createVideo.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:video_created_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(
        getVideoList({
          beginIndex: 0,
          endIndex: 9,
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
    const resultAction = await dispatch(updateVideo(data) as any);
    setSubmitting(false);
    if (updateVideo.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:video_updated_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(setSelectedVideo(null));
      dispatch(
        getVideoList({
          beginIndex: 0,
          endIndex: 9,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        EventId: selectedVideo ? selectedVideo?.EventId : null,
        RaceId: selectedVideo ? selectedVideo?.RaceId : null,
        RoundId: selectedVideo ? selectedVideo?.RoundId : null,
        VideoURL: selectedVideo ? selectedVideo?.VideoURL : "",
        VideoDecsription: selectedVideo ? selectedVideo?.VideoDecsription : "",
        Winner: selectedVideo ? selectedVideo?.Winner : "",
        Winningcamel: selectedVideo ? selectedVideo?.Winningcamel : "",
        Duration: selectedVideo
          ? dayjs(moment().format("YYYY-MM-DD") + " " + selectedVideo?.Duration)
          : "",
      }}
      validationSchema={validationSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = selectedVideo
          ? {
              RaceId: data?.RaceId,
              RoundId: data?.RoundId,
              Id: selectedVideo?.Id,
              VideoURL: data?.VideoURL,
              VideoDecsription: data?.VideoDecsription,
              Winner: data?.Winner,
              Winningcamel: data?.Winningcamel,
              Duration: dayjs(data?.Duration).format("hh:mm:ss"),
            }
          : {
              RaceId: data?.RaceId,
              RoundId: data?.RoundId,
              VideoURL: data?.VideoURL,
              VideoDecsription: data?.VideoDecsription,
              Winner: data?.Winner,
              Winningcamel: data?.Winningcamel,
              Duration: dayjs(data?.Duration).format("hh:mm:ss"),
            };
        selectedVideo
          ? updateData(payload, setErrors, resetForm, setSubmitting)
          : saveData(payload, setErrors, resetForm, setSubmitting);
      }}
      enableReinitialize={selectedVideo}
    >
      {({ submitForm, resetForm, setFieldValue, values, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="EventId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={eventListForRaceStatus === "loading"}
                label={t("form:registration_summary_filter_label_EventId")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_EventId"
                )}
                onSelect={(value: any) => {
                  dispatch(getRaceListByEvent({ eventId: value }) as any);
                  setFieldValue("RaceId", null);
                }}
              >
                {eventListForRace?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`events-for-race-list-item-${
                      item?.Id + "-" + item?.EventsNameA + index
                    }`}
                    value={item?.Id}
                  >
                    {locale === "ar" ? item?.EventsNameA : item?.EventsNameE}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="RaceId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={raceListByEventStatus === "loading"}
                label={t("form:registration_summary_filter_label_Race")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_Race"
                )}
                onSelect={(value: any) => {
                  dispatch(getRoundListByRace({ raceId: value }) as any);
                  setFieldValue("RoundId", null);
                }}
              >
                {raceListByEvent?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`races-for-race-result-list-item-${
                      item?.Id + "-" + item?.RaceNameA + index
                    }`}
                    value={item?.Id}
                  >
                    {item?.RaceDisplayName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="RoundId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={roundListByRaceStatus === "loading"}
                label={t("form:registration_summary_filter_label_Round")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_Round"
                )}
              >
                {roundListByRace?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`rounds-for-race-list-item-${
                      item?.Id + "-" + item?.RoundNameA + index
                    }`}
                    value={item?.IdLong}
                  >
                    {locale === "ar" ? item?.RoundNameA : item?.RoundNameE}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="VideoURL"
                label={t("form:video_add_label_VideoURL")}
                placeholder={t("form:video_add_placeholder_VideoURL")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="VideoDecsription"
                label={t("form:video_add_label_VideoDecsription")}
                placeholder={t("form:video_add_placeholder_VideoDecsription")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="Winner"
                label={t("form:video_add_label_Winner")}
                placeholder={t("form:video_add_placeholder_Winner")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="Winningcamel"
                label={t("form:video_add_label_Winningcamel")}
                placeholder={t("form:video_add_placeholder_Winningcamel")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                format="hh:mm:ss"
                name="Duration"
                component={Inputs.Timepicker}
                label={t(
                  "form:race_result_update_create_result_label_Duration"
                )}
                placeholder={t(
                  "form:race_result_update_create_result_placeholder_Duration"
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
                    dispatch(setSelectedVideo(null));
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

export default AddVideoForm;
