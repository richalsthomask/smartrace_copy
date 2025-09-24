import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { FormLoader } from "../../Loaders";
import { Formik } from "formik";
import * as Yup from "yup";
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
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  createRounds,
  getRoundByRace,
  updateRounds,
} from "../../../store/slices/eventsSlice";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";
import { StyledCheckbox } from "../../Camel/AgeCheck/style";
import Buttons from "../../Buttons";
import { useRouter } from "next/router";

function AddRoundForm({
  setCurrentPage,
  selectedRace,
  roundViewMode,
}: {
  setCurrentPage: any;
  selectedRace: any;
  roundViewMode: any;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale } = useRouter();

  const {
    camelCategoryList,
    camelCategoryListStatus,
    camelGenderList,
    camelGenderListStatus,
  } = useSelector((state: any) => state.common);
  const { roundDetail, roundDetailStatus } = useSelector(
    (state: any) => state.events
  );

  const raceSchema = Yup.object().shape({
    RoundNameA: Yup.string()
      .required(() => t("validation:rounds_RoundNameA_required"))
      .nullable(),
    SerailNumber: Yup.number()
      .required(() => t("validation:rounds_SerailNumber_required"))
      .typeError(() => t("validation:rounds_SerailNumber_type")),
    Category: Yup.string().required(() =>
      t("validation:rounds_Category_required")
    ),
    Gender: Yup.string().required(() => t("validation:rounds_Gender_required")),
    // RoundNameE: Yup.string()
    //   .required(() => t("validation:rounds_RoundNameE_required"))
    //   .nullable(),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createRounds(data) as any);
    setSubmitting(false);
    if (createRounds.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:rounds_created_successfully"),
          type: "success",
        })
      );
      setCurrentPage(1);
      dispatch(formModalThreeToggler(false));
      dispatch(
        getRoundByRace({
          beginIndex: 0,
          endIndex: 9,
          raceId: selectedRace?.Id,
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
    const resultAction = await dispatch(updateRounds(data) as any);
    setSubmitting(false);
    if (updateRounds.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:rounds_updated_successfully"),
          type: "success",
        })
      );
      dispatch(formModalThreeToggler(false));
      dispatch(
        getRoundByRace({
          beginIndex: 0,
          endIndex: 9,
          raceId: selectedRace?.Id,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return roundDetailStatus === "loading" ? (
    <FormLoader />
  ) : (
    <Formik
      initialValues={{
        RoundNameA: roundDetail ? roundDetail?.RoundNameA : "",
        RoundNameE: roundDetail ? roundDetail?.RoundNameE : "",
        SerailNumber: roundDetail ? roundDetail?.SerailNumber : "",
        Category: roundDetail ? roundDetail?.Category : null,
        Gender: roundDetail ? roundDetail?.Gender : null,
        IsSelfTrained: roundDetail ? (roundDetail?.IsSelfTrained ? 1 : 0) : 0,
        IsLocalCamel: roundDetail ? (roundDetail?.IsLocalCamel ? 1 : 0) : 0,
        TrophyQualificationRequired: roundDetail
          ? roundDetail?.TrophyQualificationRequired
            ? 1
            : 0
          : 0,
      }}
      enableReinitialize={roundDetail}
      validationSchema={raceSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = roundDetail
          ? {
              ...data,
              IdLong: roundDetail?.IdLong,
              RaceId: selectedRace?.Id,
            }
          : {
              ...data,
              RaceId: selectedRace?.Id,
            };

        roundDetail
          ? updateData(payload, setErrors, resetForm, setSubmitting)
          : saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting, setFieldValue, values, errors }) => (
        <Form layout="vertical" autoComplete="off" disabled={roundViewMode}>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="RoundNameA"
                label={t("form:rounds_label_RoundNameA")}
                placeholder={t("form:rounds_placeholder_RoundNameA")}
                children={undefined}
                submitButton={undefined}
                maxLength="250"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="RoundNameE"
                label={t("form:rounds_label_RoundNameE")}
                placeholder={t("form:rounds_placeholder_RoundNameE")}
                children={undefined}
                submitButton={undefined}
                maxLength="250"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="SerailNumber"
                label={t("form:rounds_label_SerailNumber")}
                placeholder={t("form:rounds_placeholder_SerailNumber")}
                children={undefined}
                submitButton={undefined}
                maxLength="3"
              />
            </Col>
          </Row>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Category"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelCategoryListStatus === "loading"}
                label={t("form:rounds_label_Category")}
                placeholder={t("form:rounds_placeholder_Category")}
              >
                {camelCategoryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-category-list-item-${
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
                name="Gender"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelGenderListStatus === "loading"}
                label={t("form:rounds_label_Gender")}
                placeholder={t("form:rounds_placeholder_Gender")}
              >
                {camelGenderList?.map((item: any, index: any) => (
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
          </Row>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <StyledCheckbox>
                <Checkbox
                  checked={values?.IsSelfTrained === 1 ? true : false}
                  onChange={(e: any) => {
                    if (e.target.checked) {
                      setFieldValue("IsSelfTrained", 1);
                    } else {
                      setFieldValue("IsSelfTrained", 0);
                    }
                  }}
                >
                  {t("form:rounds_label_IsSelfTrained")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <StyledCheckbox>
                <Checkbox
                  checked={values?.IsLocalCamel === 1 ? true : false}
                  onChange={(e: any) => {
                    if (e.target.checked) {
                      setFieldValue("IsLocalCamel", 1);
                    } else {
                      setFieldValue("IsLocalCamel", 0);
                    }
                  }}
                >
                  {t("form:rounds_label_IsLocalCamel")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <StyledCheckbox>
                <Checkbox
                  checked={
                    values?.TrophyQualificationRequired === 1 ? true : false
                  }
                  onChange={(e: any) => {
                    if (e.target.checked) {
                      setFieldValue("TrophyQualificationRequired", 1);
                    } else {
                      setFieldValue("TrophyQualificationRequired", 0);
                    }
                  }}
                >
                  {t("form:rounds_label_TrophyQualificationRequired")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
          </Row>
          <Divider />
          {roundViewMode ? null : (
            <Row justify="end">
              <Col>
                <Space>
                  <Buttons.Button
                    filled={false}
                    onClick={() => {
                      dispatch(formModalThreeToggler(false));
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

export default AddRoundForm;
