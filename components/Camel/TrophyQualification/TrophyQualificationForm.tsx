import * as Yup from "yup";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import FormField from "../../FormField";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import React, { Fragment, useCallback, useState } from "react";
import { ENDINDEX } from "../../../lib/constants";
import { CamelDetailsLoader } from "../../Loaders";
import { useDispatch, useSelector } from "react-redux";
import { CamelDetails, DetailItem, Label, Value } from "../style";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  getCamelDetailById,
  resetCamel,
} from "../../../store/slices/camelSlice";
import {
  formModalToggler,
  getCamelSearchList,
} from "../../../store/slices/commonSlice";
import { createNewTrophyQualification } from "../../../store/slices/trophyQualificationSlice";
import {
  getRaceListByEvent,
  getRoundListByRace,
} from "../../../store/slices/eventsSlice";
import ReadOnlyTextField from "../../ReadOnlyTextField";
import { debounce } from "lodash";

function TrophyQualificationForm() {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState<string | null>(null);

  const { camelsList, camelListStatus } = useSelector(
    (state: any) => state.common
  );
  const { camel, camelFetchingStatus } = useSelector(
    (state: any) => state.camel
  );
  const {
    eventListForRace,
    eventListForRaceStatus,
    raceListByEvent,
    raceListByEventStatus,
    roundListByRace,
    roundListByRaceStatus,
  } = useSelector((state: any) => state.events);

  // Define the validation schema using Yup
  const validationSchema = Yup.object().shape({
    EventId: Yup.number().required(() =>
      t("validation:trophy_qualification_EventId_required")
    ),
    RaceId: Yup.number().test({
      name: "required",
      test: function (value) {
        const eventId = this.resolve(Yup.ref("EventId")) as number | null;
        return eventId !== null ? value !== undefined : true;
      },
      message: () => t("validation:trophy_qualification_RaceId_required"),
    }),
    RoundId: Yup.number().test({
      name: "required",
      test: function (value) {
        const raceId = this.resolve(Yup.ref("RaceId")) as number | null;
        return raceId !== null ? value !== undefined : true;
      },
      message: () => t("validation:trophy_qualification_RoundId_required"),
    }),
    CamelId: Yup.number().required(() =>
      t("validation:trophy_qualification_CamelId_required")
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
    const resultAction = await dispatch(
      createNewTrophyQualification(data) as any
    );
    setSubmitting(false);
    if (createNewTrophyQualification.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:trophy_qualification_new_trophy_qualification_created_successfully"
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
          CamelId: null,
          RaceId: null,
          RoundId: null,
          EventId: null,
        }}
        validationSchema={validationSchema}
        onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
          const payload = {
            CamelId: data?.CamelId,
            RoundId: data?.RoundId,
          };
          saveData(payload, setErrors, resetForm, setSubmitting);
        }}>
        {({ submitForm, resetForm, setFieldValue, values, isSubmitting }) => (
          <Form layout="vertical">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <FormField
                  showSearch
                  name="EventId"
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  loading={eventListForRaceStatus === "loading"}
                  label={t("form:qualification_label_EventId")}
                  placeholder={t("form:qualification_placeholder_EventId")}
                  onSelect={(value: any) => {
                    dispatch(getRaceListByEvent({ eventId: value }) as any);
                    setFieldValue("RaceId", null);
                  }}>
                  {eventListForRace?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`events-for-race-list-item-${
                        item?.Id + "-" + item?.EventsNameA + index
                      }`}
                      value={item?.Id}>
                      {locale === "ar" ? item?.EventsNameA : item?.EventsNameE}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <FormField
                  showSearch
                  name="RaceId"
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  loading={raceListByEventStatus === "loading"}
                  label={t("form:trophy_qualification_label_Race")}
                  placeholder={t("form:trophy_qualification_placeholder_Race")}
                  onSelect={(value: any) => {
                    dispatch(getRoundListByRace({ raceId: value }) as any);
                    setFieldValue("RoundId", null);
                  }}>
                  {raceListByEvent?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`races-for-race-list-item-${
                        item?.Id + "-" + item?.RaceNameA + index
                      }`}
                      value={item?.Id}>
                      {locale === "ar" ? item?.RaceNameA : item?.RaceNameE}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <FormField
                  showSearch
                  name="RoundId"
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  loading={roundListByRaceStatus === "loading"}
                  label={t("form:trophy_qualification_label_Round")}
                  placeholder={t(
                    "form:trophy_qualification_placeholder_Round"
                  )}>
                  {roundListByRace?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`rounds-for-race-list-item-${
                        item?.Id + "-" + item?.RoundNameA + index
                      }`}
                      value={item?.IdLong}>
                      {locale === "ar" ? item?.RoundNameA : item?.RoundNameE}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <FormField
                  showSearch
                  isSearchable
                  onSelect={(value: any) => {
                    dispatch(
                      getCamelDetailById({
                        camelId: value,
                      }) as any
                    );
                  }}
                  name="CamelId"
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  onSearch={handleCamelSearch}
                  onPopupScroll={handleCamelPopupScroll}
                  onSearchClick={handleCamelSearchClick}
                  loading={camelListStatus === "loading"}
                  label={t("form:trophy_qualification_label_camel")}
                  placeholder={t(
                    "form:trophy_qualification_placeholder_camel"
                  )}>
                  {camelsList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`camel-list-item-${
                        item?.CamelId +
                        "-" +
                        item?.MicrochipNumber +
                        "-" +
                        index
                      }`}
                      value={item?.CamelId}>
                      {item?.MicrochipNumber + " - " + item?.CamelName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:local_camels_camel_name")}
                  value={
                    locale === "ar"
                      ? camel?.CamelNameA || "-"
                      : camel?.CamelNameE || "-"
                  }
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <ReadOnlyTextField
                  label={t("common:age_check_details_micropchipNumber")}
                  value={camel?.MicrochipNumber || "-"}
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
                  label={t("common:self_training_camel_details_label_Category")}
                  value={camel?.CamelCategoryName || "-"}
                />
              </Col>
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
                    }}>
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
    </Fragment>
  );
}

export default TrophyQualificationForm;
