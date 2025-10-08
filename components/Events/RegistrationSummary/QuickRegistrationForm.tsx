import React, { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalToggler,
  getLocalizedStringByCode,
  getParticipantSearchList,
  resetParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { Formik } from "formik";
import {
  Checkbox,
  Col,
  Divider,
  Form,
  Row,
  Select as SelectOption,
  Space,
} from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  getCamelListForRegistration,
  quickRegisterRace,
  registerRace,
  resetCamelListForRegistration,
} from "../../../store/slices/raceRegistrationSlice";
import _, { debounce } from "lodash";
import * as Yup from "yup";
import { StyledCheckbox } from "../../Camel/AgeCheck/style";
import ReadOnlyTextField from "../../ReadOnlyTextField";

function QuickRegistrationForm({ selectedRoundId }: { selectedRoundId: any }) {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);
  const [selectedCamelId, setSelectedCamelId] = useState<string | null>(null);
  const { participantsList, participantListStatus } = useSelector(
    (state: any) => state.common
  );

  const { camelListForRegistration, camelListForRegistrationStatus } =
    useSelector((state: any) => state.raceRegistrations);

  const validationSchema = Yup.object().shape({
    // CamelName: Yup.string().required(() =>
    //   t("validation:quick_registration_CamelName_required")
    // ),
    participantId: Yup.string().required(() =>
      t("validation:search_camel_ParticipantId_required")
    ),
    CamelId: Yup.string().required(() =>
      t("validation:quick_registration_CamelId_required")
    ),
    NeckNumber: Yup.string().required(() =>
      t("validation:quick_registration_NeckNumber_required")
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
    const resultAction = await dispatch(quickRegisterRace(data) as any);
    setSubmitting(false);
    if (quickRegisterRace.fulfilled.match(resultAction)) {
      resetForm();
      const messageCode =
        resultAction?.payload?.data > 0
          ? "SMR_RCS_REG_MSG_REG_SUCCESS"
          : "SMR_RCS_REG_MSG_REG_FAILED";
      const message = await dispatch(
        getLocalizedStringByCode({ resourceCode: messageCode }) as any
      );
      dispatch(
        createNotification({
          message:
            message?.payload?.data || t("common:race_register_successfully"),
          type:
            messageCode === "SMR_RCS_REG_MSG_REG_SUCCESS" ? "success" : "error",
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
        IsTrainer: false,
        NeckNumber: "",
        // CamelName: selectedCamelId
        //   ? _.find(
        //       camelListForRegistration,
        //       (camel) => camel?.Camel?.Id == selectedCamelId
        //     )?.CamelDisplayName
        //   : "",
        CamelId: null,
      }}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          CamelId: data?.CamelId,
          NeckNumber: data?.NeckNumber,
          RoundId: selectedRoundId,
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({
        submitForm,
        resetForm,
        setFieldValue,
        isSubmitting,
        values,
        errors,
      }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <Row gutter={[16, 8]}>
                <Col span={18}>
                  <FormField
                    showSearch
                    isSearchable
                    allowClear
                    name="participantId"
                    // validateStatus={false}
                    submitButton={undefined}
                    component={Inputs.Select}
                    optionFilterProp="children"
                    onSearch={handleParticipantSearch}
                    onPopupScroll={handleParticipantPopupScroll}
                    onSearchClick={handleParticipantSearchClick}
                    onClear={() => {
                      dispatch(resetCamelListForRegistration());
                      setFieldValue("CamelId", null);
                    }}
                    loading={participantListStatus === "loading"}
                    onSelect={(value: any) => {
                      setFieldValue("CamelId", null);
                      dispatch(
                        getCamelListForRegistration({
                          participantId: value,
                          roundId: selectedRoundId,
                          asTrainer: values?.IsTrainer ? "True" : "False",
                        }) as any
                      );
                    }}
                    label={t("form:race_quick_registration_label_participant")}
                    placeholder={t(
                      "form:race_quick_registration_placeholder_participant"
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
                <Col
                  span={6}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    marginTop: "10px",
                  }}
                >
                  <StyledCheckbox
                    style={{
                      marginTop: "10px",
                    }}
                  >
                    <Checkbox
                      checked={values?.IsTrainer}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFieldValue("IsTrainer", true);
                        } else {
                          setFieldValue("IsTrainer", false);
                        }
                      }}
                    >
                      {t(
                        "common:new_race_registration_is_trainer_label_IsTrainer"
                      )}
                    </Checkbox>
                  </StyledCheckbox>
                </Col>
              </Row>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="CamelId"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelListForRegistrationStatus === "loading"}
                label={t("form:race_quick_registration_label_camelId")}
                placeholder={t(
                  "form:race_quick_registration_placeholder_camelId"
                )}
              >
                {camelListForRegistration?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-gender-list-item-${
                      item?.Camel?.Id + "-" + item?.CamelDisplayName + index
                    }`}
                    value={item?.Camel?.Id}
                  >
                    {item?.Camel?.CamelDisplayName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              {/* <FormField
                component={Inputs.Input}
                name="CamelName"
                label={t("form:race_quick_registration_label_CamelName")}
                placeholder={t(
                  "form:race_quick_registration_placeholder_CamelName"
                )}
                children={undefined}
                submitButton={undefined}
              /> */}
              <ReadOnlyTextField
                label={t("form:race_quick_registration_label_CamelName")}
                value={
                  _.find(
                    camelListForRegistration,
                    (camel) => camel?.Camel?.Id == values?.CamelId
                  )?.CamelDisplayName || "-"
                }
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
  );
}

export default QuickRegistrationForm;
