import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import { Formik } from "formik";
import React from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  getTemplateDetailsByTemplateId,
  resetTemplateDetailList,
} from "../../../store/slices/eventsSlice";
import Buttons from "../../Buttons";
import { formModalToggler } from "../../../store/slices/commonSlice";
import Popconfirm from "../../../components/CustomPopconfirm";
import useCreateEditDeleteAccess from "../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";
import { useRouter } from "next/router";

function RoundTemplateSelecter({
  setSelectedTemplateId,
  handleTemplateDelete,
  setCurrentPage,
}: {
  setSelectedTemplateId: any;
  handleTemplateDelete: any;
  setCurrentPage: any;
}) {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const router = useRouter();

  const { templateList, templateListStatus } = useSelector(
    (state: any) => state.events
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
      }}>
      <div
        style={{
          width: "100%",
        }}>
        <Formik
          initialValues={{
            templateId: null,
          }}
          onSubmit={(data) => {
            setSelectedTemplateId(data?.templateId);
            setCurrentPage(1);
            dispatch(
              getTemplateDetailsByTemplateId({
                beginIndex: 0,
                endIndex: 9,
                templateId: data?.templateId,
              }) as any
            );
          }}>
          {({ submitForm }) => (
            <Form layout="vertical">
              <Row gutter={[16, 8]}>
                <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
                  <FormField
                    showSearch
                    allowClear
                    onSelect={submitForm}
                    onClear={() => {
                      dispatch(resetTemplateDetailList());
                    }}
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
                    )}>
                    {templateList?.map((item: any, index: any) => (
                      <SelectOption.Option
                        key={`race-management-round-templates-template-list-item-${item?.Id}-${index}`}
                        value={item?.Id}>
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

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginLeft: "auto",
        }}>
        <Space>
          {useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Delete"
          ) ? (
            <Popconfirm
              placement="bottom"
              title={t("common:popup_confirm_alert_text")}
              description={t("common:rounds_template_delete_confirm_text")}
              onConfirm={() => handleTemplateDelete()}
              okText={t("common:popup_confirm_ok_text")}
              cancelText={t("common:popup_confirm_cancel_text")}
              loading={false}>
              <Buttons.Button filled={false}>
                {t("common:btn_text_delete_template")}
              </Buttons.Button>
            </Popconfirm>
          ) : null}
          {useCreateEditDeleteAccess(
            _.trimStart(router.pathname, "/"),
            "Create"
          ) ? (
            <Buttons.Button
              onClick={() => {
                dispatch(formModalToggler(true));
              }}>
              {t("common:btn_text_new_template")}
            </Buttons.Button>
          ) : null}
        </Space>
      </div>
    </div>
  );
}

export default RoundTemplateSelecter;
