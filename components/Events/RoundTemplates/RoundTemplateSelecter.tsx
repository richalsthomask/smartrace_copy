import { Col, Form, Row, Select as SelectOption } from "antd";
import { Formik } from "formik";
import React from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { getTemplateDetailsByTemplateId } from "../../../store/slices/eventsSlice";

function RoundTemplateSelecter({
  setSelectedTemplateId,
}: {
  setSelectedTemplateId: any;
}) {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { templateList, templateListStatus } = useSelector(
    (state: any) => state.events
  );

  return (
    <div>
      <Formik
        initialValues={{
          templateId: null,
        }}
        onSubmit={(data) => {
          setSelectedTemplateId(data?.templateId);
          dispatch(
            getTemplateDetailsByTemplateId({
              beginIndex: 1,
              endIndex: 10,
              templateId: data?.templateId,
            }) as any
          );
        }}
      >
        {({ submitForm, resetForm, setFieldValue, values }) => (
          <Form layout="vertical">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={8} xxl={8}>
                <FormField
                  showSearch
                  allowClear
                  onSelect={submitForm}
                  name="templateId"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  loading={templateListStatus === "loading"}
                  label={t(
                    "common:race_management_round_template_template_selecter_label_template"
                  )}
                  placeholder={t(
                    "common:race_management_round_template_template_selecter_placeholder_template"
                  )}
                >
                  {templateList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`race-management-round-templates-template-list-item-${item?.Id}-${index}`}
                      value={item?.Id}
                    >
                      {item?.TemplateName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
            </Row>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default RoundTemplateSelecter;
