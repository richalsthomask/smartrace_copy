import { Formik } from "formik";
import Inputs from "../../Inputs";
import FormField from "../../FormField";
import { useTranslation } from "react-i18next";
import React, { Fragment, useCallback, useState } from "react";
import { ENDINDEX } from "../../../lib/constants";
import { useDispatch, useSelector } from "react-redux";
import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import {
  getCamelDetailById,
  resetCamel,
} from "../../../store/slices/camelSlice";
import {
  formModalToggler,
  getCamelSearchList,
} from "../../../store/slices/commonSlice";
import { CamelDetails, DetailItem, Value, Label } from "../style";
import { useRouter } from "next/router";
import { CamelDetailsLoader } from "../../Loaders";
import Buttons from "../../Buttons";
import { createNewSelfTrain } from "../../../store/slices/selfTrainingSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import ReadOnlyTextField from "../../ReadOnlyTextField";
import * as Yup from "yup";
import { debounce } from "lodash";

function SelfTrainingForm() {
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

  const selfTrainingSchema = Yup.object().shape({
    ApplicantContact: Yup.string().required(() =>
      t("common:self_training_ApplicantContact_type")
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
    const resultAction = await dispatch(createNewSelfTrain(data) as any);
    setSubmitting(false);
    if (createNewSelfTrain.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t(
            "common:self_training_new_self_train_created_successfully"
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
          camelId: null,
        }}
        onSubmit={(data) => {
          dispatch(
            getCamelDetailById({
              camelId: data?.camelId,
            }) as any
          );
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
                  name="camelId"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  onSearch={handleCamelSearch}
                  onPopupScroll={handleCamelPopupScroll}
                  onSearchClick={handleCamelSearchClick}
                  loading={camelListStatus === "loading"}
                  label={t("form:age_check_and_camel_label_camel")}
                  placeholder={t("form:age_check_and_camel_placeholder_camel")}
                >
                  {camelsList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`camel-list-item-${
                        item?.CamelId +
                        "-" +
                        item?.MicrochipNumber +
                        "-" +
                        index
                      }`}
                      value={item?.CamelId}
                    >
                      {item?.MicrochipNumber + " - " + item?.CamelName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
      {camelFetchingStatus === "loading" ? (
        <CamelDetails>
          <CamelDetailsLoader />
        </CamelDetails>
      ) : camel ? (
        <Formik
          initialValues={{
            ApplicantContact: "",
            ApplicantName: "",
            CamelId: camel?.Id,
          }}
          validationSchema={selfTrainingSchema}
          onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
            const payload = {
              ...data,
              CamelId: camel?.Id,
            };
            saveData(payload, setErrors, resetForm, setSubmitting);
          }}
        >
          {({ submitForm, resetForm, setFieldValue, values, isSubmitting }) => (
            <Form layout="vertical" autoComplete="off">
              <Row gutter={[16, 8]}>
                <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                  <ReadOnlyTextField
                    label={t("common:local_camels_camel_name")}
                    value={
                      locale === "ar"
                        ? camel?.CamelNameA || "-"
                        : camel?.CamelNameE || "-"
                    }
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
                    label={t(
                      "common:self_training_camel_details_label_Category"
                    )}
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
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="ApplicantName"
                    label={t("common:self_training_label_ApplicantName")}
                    placeholder={t(
                      "common:self_training_placeholder_ApplicantName"
                    )}
                    children={undefined}
                    submitButton={undefined}
                    maxLength="20"
                  />
                </Col>
                <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                  <FormField
                    component={Inputs.Input}
                    name="ApplicantContact"
                    label={t("common:self_training_label_ApplicantContact")}
                    placeholder={t(
                      "common:self_training_placeholder_ApplicantContact"
                    )}
                    children={undefined}
                    submitButton={undefined}
                    maxLength="20"
                    number={true}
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
                        dispatch(resetCamel());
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

export default SelfTrainingForm;
