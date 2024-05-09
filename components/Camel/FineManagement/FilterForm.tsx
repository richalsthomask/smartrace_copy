import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  getFineTeams,
  getParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { Formik } from "formik";
import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { getFineList, setCamelFilters } from "../../../store/slices/fineSlice";
import Buttons from "../../Buttons";
import dayjs from "dayjs";
import _ from "lodash";

function FilterForm() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    dispatch(getFineTeams({}) as any);
  }, [dispatch]);

  const { camelFilters } = useSelector((state: any) => state.fine);
  const { fineTeamsList, fineTeamsListStatus } = useSelector(
    (state: any) => state.common
  );

  return (
    <Formik
      initialValues={{
        participantId:
          !_.isEmpty(camelFilters) && camelFilters?.participantId
            ? camelFilters?.participantId
            : null,
        periodFrom:
          !_.isEmpty(camelFilters) && camelFilters?.periodFrom
            ? dayjs(camelFilters?.periodFrom)
            : null,
        periodTo:
          !_.isEmpty(camelFilters) && camelFilters?.periodTo
            ? dayjs(camelFilters?.periodTo)
            : null,
        teamId:
          !_.isEmpty(camelFilters) && camelFilters?.teamId
            ? camelFilters?.teamId
            : 3,
      }}
      enableReinitialize
      onSubmit={(data) => {
        const payload = {
          participantId: data?.participantId || "",
          teamId: data?.teamId || "",
          periodFrom: data?.periodFrom
            ? dayjs(data?.periodFrom).format("YYYY-MM-DD")
            : "",
          periodTo: data?.periodTo
            ? dayjs(data?.periodTo).format("YYYY-MM-DD")
            : "",
        };
        dispatch(setCamelFilters(payload));
        dispatch(
          getFineList({ ...payload, beginIndex: 0, endIndex: 9 }) as any
        );
        localStorage.setItem("camel_fine_filter", JSON.stringify(payload));
      }}
    >
      {({ submitForm, resetForm, setFieldValue, values }) => (
        <Form layout="horizontal" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={6} xxl={6}>
              <FormField
                format="DD/MM/YYYY"
                name="periodFrom"
                component={Inputs.Datepicker}
                validateStatus={false}
                label={t("form:banned_camel_label_PeriodFrom")}
                placeholder={t("form:banned_camel_placeholder_PeriodFrom")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={6} xxl={6}>
              <FormField
                format="DD/MM/YYYY"
                name="periodTo"
                component={Inputs.Datepicker}
                validateStatus={false}
                label={t("form:banned_camel_label_PeriodTo")}
                placeholder={t("form:banned_camel_placeholder_PeriodTo")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={6} xxl={6}>
              <FormField
                showSearch
                name="teamId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={fineTeamsListStatus === "loading"}
                label={t("form:fine_filter_label_teamId")}
                placeholder={t("form:fine_filter_placeholder_teamId")}
              >
                {fineTeamsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`fine-teams-list-item-${item?.id + "-" + index}`}
                    value={item?.id}
                  >
                    {item?.name}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={6} xxl={6}>
              <Space>
                {/* <Buttons.Button
                  onClick={() => {
                    resetForm();
                    dispatch(setCamelFilters({}));
                  }}
                  filled={false}
                >
                  {t("common:button_text_clear")}
                </Buttons.Button> */}
                <Buttons.Button onClick={submitForm}>
                  {t("common:button_text_search")}
                </Buttons.Button>
              </Space>
            </Col>
          </Row>
          {/* <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  onClick={() => {
                    resetForm();
                    dispatch(setCamelFilters({}));
                  }}
                  filled={false}
                >
                  {t("common:button_text_clear")}
                </Buttons.Button>
                <Buttons.Button onClick={submitForm}>
                  {t("common:button_text_search")}
                </Buttons.Button>
              </Space>
            </Col>
          </Row> */}
        </Form>
      )}
    </Formik>
  );
}

export default FilterForm;
