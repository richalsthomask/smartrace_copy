import {
  Col,
  Divider,
  Form,
  Row,
  Space,
  Select as SelectOption,
  Checkbox,
} from "antd";
import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  createRoundTemplate,
  getTemplateList,
} from "../../../store/slices/eventsSlice";
import Buttons from "../../Buttons";
import { StyledCheckbox } from "../../Camel/AgeCheck/style";
import * as Yup from "yup";
import { useRouter } from "next/router";
function RoundTemplateAddForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale } = useRouter();

  const {
    camelCategoryList,
    camelCategoryListStatus,
    camelGenderList,
    camelGenderListStatus,
  } = useSelector((state: any) => state.common);

  const raceSchema = Yup.object().shape({
    TemplateName: Yup.string()
      .required(() => t("validation:round_template_TemplateName_required"))
      .nullable(),
    SerailNumber: Yup.number()
      .required(() => t("validation:round_template_SerailNumber_required"))
      .typeError(() => t("validation:round_template_SerailNumber_type")),
    Category: Yup.string().required(() =>
      t("validation:round_template_Category_required")
    ),
    Gender: Yup.string().required(() =>
      t("validation:round_template_Gender_required")
    ),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createRoundTemplate(data) as any);
    setSubmitting(false);
    if (createRoundTemplate.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:round_template_created_successfully"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
      dispatch(getTemplateList({}) as any);
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      enableReinitialize
      initialValues={{
        TemplateName: "",
        IsSelfTrained: 0,
        IsLocalCamel: 0,
        IsPublicOnly: 0,
        Category: null,
        Gender: null,
        SerailNumber: "",
      }}
      validationSchema={raceSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting, setFieldValue, values, errors }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="TemplateName"
                label={t("form:round_template_edit_label_TemplateName")}
                placeholder={t(
                  "form:round_template_edit_placeholder_TemplateName"
                )}
                children={undefined}
                submitButton={undefined}
                maxLength="250"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="Category"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelCategoryListStatus === "loading"}
                label={t("form:round_template_edit_label_Category")}
                placeholder={t("form:round_template_edit_placeholder_Category")}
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
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="Gender"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelGenderListStatus === "loading"}
                label={t("form:round_template_edit_label_Gender")}
                placeholder={t("form:round_template_edit_placeholder_Gender")}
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
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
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
                  {t("form:round_template_edit_label_IsSelfTrained")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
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
                  {t("form:round_template_edit_label_IsLocalCamel")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <StyledCheckbox>
                <Checkbox
                  checked={values?.IsPublicOnly === 1 ? true : false}
                  onChange={(e: any) => {
                    if (e.target.checked) {
                      setFieldValue("IsPublicOnly", 1);
                    } else {
                      setFieldValue("IsPublicOnly", 0);
                    }
                  }}
                >
                  {t("form:round_template_edit_label_IsPublicOnly")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
          </Row>
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="SerailNumber"
                label={t("form:round_template_edit_label_SerailNumber")}
                placeholder={t(
                  "form:round_template_edit_placeholder_SerailNumber"
                )}
                children={undefined}
                submitButton={undefined}
                maxLength="2"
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

export default RoundTemplateAddForm;
