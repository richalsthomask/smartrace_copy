import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { FormLoader } from "../../Loaders";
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
import { useTranslation } from "react-i18next";
import { StyledCheckbox } from "../../Camel/AgeCheck/style";
import Buttons from "../../Buttons";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import {
  getTemplateDetailsByTemplateId,
  updateRoundTemplate,
} from "../../../store/slices/eventsSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import * as Yup from "yup";
import { useRouter } from "next/router";
function RoundTemplateEditForm({
  selectedTemplateId,
}: {
  selectedTemplateId: any;
}) {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { templateDetails, templateDetailsStatus } = useSelector(
    (state: any) => state.events
  );

  const raceSchema = Yup.object().shape({
    RoundNameA: Yup.string()
      .required(() => t("validation:rounds_RoundNameA_required"))
      .nullable(),
    TemplateName: Yup.string()
      .required(() => t("validation:round_template_TemplateName_required"))
      .nullable(),
    // SerailNumber: Yup.number()
    //   .required(() => t("validation:round_template_SerailNumber_required"))
    //   .typeError(() => t("validation:round_template_SerailNumber_type")),
    Category: Yup.string().required(() =>
      t("validation:round_template_Category_required")
    ),
    Gender: Yup.string().required(() =>
      t("validation:round_template_Gender_required")
    ),
    RoundNameE: Yup.string()
      .required(() => t("validation:rounds_RoundNameE_required"))
      .nullable(),
  });

  const {
    camelCategoryList,
    camelCategoryListStatus,
    camelGenderList,
    camelGenderListStatus,
  } = useSelector((state: any) => state.common);

  const updateData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(updateRoundTemplate(data) as any);
    setSubmitting(false);
    if (updateRoundTemplate.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:round_template_updated_successfully"),
          type: "success",
        })
      );
      dispatch(
        getTemplateDetailsByTemplateId({
          beginIndex: 0,
          endIndex: 9,
          templateId: selectedTemplateId,
        }) as any
      );
      dispatch(formModalTwoToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return templateDetailsStatus === "loading" ? (
    <FormLoader />
  ) : (
    <Formik
      enableReinitialize
      initialValues={{
        RoundNameA: templateDetails ? templateDetails?.RoundNameA : "",
        RoundNameE: templateDetails ? templateDetails?.RoundNameE : "",
        TemplateName: templateDetails ? templateDetails?.TemplateName : "",
        IsSelfTrained: templateDetails
          ? templateDetails?.IsSelfTrained
            ? 1
            : 0
          : 0,
        IsLocalCamel: templateDetails
          ? templateDetails?.IsLocalCamel
            ? 1
            : 0
          : 0,
        IsPublicOnly: templateDetails
          ? templateDetails?.IsPublicOnly
            ? 1
            : 0
          : 0,
        Category: templateDetails ? templateDetails?.Category : null,
        Gender: templateDetails ? templateDetails?.Gender : null,
      }}
      validationSchema={raceSchema}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          Id: templateDetails?.Id,
        };
        updateData(payload, setErrors, resetForm, setSubmitting);
      }}
    >
      {({ submitForm, isSubmitting, setFieldValue, values, errors }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="RoundNameA"
                label={t("form:round_template_edit_label_RoundNameA")}
                placeholder={t(
                  "form:round_template_edit_placeholder_RoundNameA"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="RoundNameE"
                label={t("form:round_template_edit_label_RoundNameE")}
                placeholder={t(
                  "form:round_template_edit_placeholder_RoundNameE"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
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
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="Category"
                validateStatus={false}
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
                validateStatus={false}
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
          <Divider />
          <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    dispatch(formModalTwoToggler(false));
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

export default RoundTemplateEditForm;
