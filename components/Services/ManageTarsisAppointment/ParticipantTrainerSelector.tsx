import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import { Formik } from "formik";
import React, { useCallback, useState } from "react";
import FormField from "../../FormField";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalNineToggler,
  getParticipantSearchList,
  getTrainerSearchList,
  resetParticipantSearchList,
  resetTrainerSearchList,
} from "../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import Inputs from "../../Inputs";
import { ENDINDEX } from "../../../lib/constants";
import { debounce } from "lodash";
import Buttons from "../../Buttons";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  CreateTraisisParticipantTrainer,
  getParticipantTrainerList,
} from "../../../store/slices/tarsisAppointmentSlice";
import * as Yup from "yup";

function ParticipantTrainerSelector() {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  const {
    participantsList,
    participantListStatus,
    trainersList,
    trainerListStatus,
  } = useSelector((state: any) => state.common);

  const handleParticipantPopupScroll = async (
    e: React.UIEvent<HTMLDivElement>
  ) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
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

  const handleTrainerPopupScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getTrainerSearchList({
          searchText: searchText || "",
          beginIndex: participantsList?.length, // Update with appropriate values
          endIndex: participantsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleTrainerSearch = async (value: string) => {
    debouncedTrainerSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedTrainerSearch = useCallback(
    debounce((value) => {
      dispatch(
        getTrainerSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleTrainerSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getTrainerSearchList({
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
      CreateTraisisParticipantTrainer(data) as any
    );
    setSubmitting(false);
    if (CreateTraisisParticipantTrainer.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message:
            resultAction?.payload?.message ||
            t("common:tarsis_participant_trainer_create_success"),
          type: "success",
        })
      );
      dispatch(
        getParticipantTrainerList({
          beginIndex: 0,
          endIndex: 9,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  const validateSchema = Yup.object().shape({
    ParticipantId: Yup.number().required(() => t("participant_required")),
    TrainerId: Yup.number().required(() => t("trainer_required")),
  });
  return (
    <Formik
      initialValues={{
        ParticipantId: null,
        TrainerId: null,
      }}
      enableReinitialize
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        saveData(data, setErrors, resetForm, setSubmitting);
      }}
      validationSchema={validateSchema}
    >
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
              <FormField
                showSearch
                isSearchable
                allowClear
                onClear={() => dispatch(resetParticipantSearchList({}))}
                name="ParticipantId"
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
                error="sss"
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
            <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
              <FormField
                showSearch
                isSearchable
                allowClear
                onClear={() => dispatch(resetTrainerSearchList({}))}
                name="TrainerId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleTrainerSearch}
                onPopupScroll={handleTrainerPopupScroll}
                onSearchClick={handleTrainerSearchClick}
                loading={trainerListStatus === "loading"}
                label={t("common:select_participant_and_camel_label_trainer")}
                placeholder={t(
                  "common:select_participant_and_camel_placeholder_trainer"
                )}
              >
                {trainersList?.map((item: any, index: any) => (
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
            <Col
              xs={24}
              sm={24}
              md={12}
              lg={8}
              xl={8}
              xxl={8}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                marginTop: "5px",
              }}
            >
              <Space>
                <Buttons.Button onClick={submitForm} loading={isSubmitting}>
                  {t("common:btn_text_ok")}
                </Buttons.Button>
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    dispatch(formModalNineToggler(false));
                  }}
                >
                  {t("common:btn_text_close")}
                </Buttons.Button>
              </Space>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default ParticipantTrainerSelector;
