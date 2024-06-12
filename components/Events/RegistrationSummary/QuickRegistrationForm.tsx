import React, { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalToggler,
  getParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { Formik } from "formik";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { registerRace } from "../../../store/slices/raceRegistrationSlice";
import { debounce } from "lodash";

function QuickRegistrationForm() {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  const { participantsList, participantListStatus } = useSelector(
    (state: any) => state.common
  );

  const { camelListForRegistration, camelListForRegistrationStatus } =
    useSelector((state: any) => state.raceRegistrations);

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
    const resultAction = await dispatch(registerRace(data) as any);
    setSubmitting(false);
    if (registerRace.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:race_register_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        participantId: null,
      }}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}>
      {({ submitForm, resetForm, setFieldValue, isSubmitting, values }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                isSearchable
                allowClear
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
                label={t("form:race_quick_registration_label_participant")}
                placeholder={t(
                  "form:race_quick_registration_placeholder_participant"
                )}>
                {participantsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`participant-list-item-${
                      item?.ParticipantId + "-" + index
                    }`}
                    value={
                      item?.CountryOfRegistrationCode +
                      "-" +
                      item?.ParticipantNumber
                    }>
                    {item?.CountryOfRegistrationCode +
                      " - " +
                      item?.ParticipantNumber +
                      " - " +
                      item?.ParticipantName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="camelId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelListForRegistrationStatus === "loading"}
                label={t("form:race_quick_registration_label_camelId")}
                placeholder={t(
                  "form:race_quick_registration_placeholder_camelId"
                )}>
                {camelListForRegistration?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-gender-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}>
                    {item?.name}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="CamelName"
                label={t("form:race_quick_registration_label_CamelName")}
                placeholder={t(
                  "form:race_quick_registration_placeholder_CamelName"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="NeckNumber"
                label={t("form:race_quick_registration_label_NeckNumber")}
                placeholder={t(
                  "form:race_quick_registration_placeholder_NeckNumber"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
          </Row>
          <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    dispatch(formModalToggler(false));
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
  );
}

export default QuickRegistrationForm;
