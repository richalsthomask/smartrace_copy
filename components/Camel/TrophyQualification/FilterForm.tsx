import React from "react";
import * as Yup from "yup";
import moment from "moment";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import FormField from "../../FormField";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Col, Form, Row, Select as SelectOption } from "antd";
import { getTrophyQualifiedCamelList } from "../../../store/slices/trophyQualificationSlice";

function FilterForm() {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { camelAgeList, camelAgeListStatus } = useSelector(
    (state: any) => state.common
  );

  const trophyQualificationFilterSchema = Yup.object().shape({
    raceDateFrom: Yup.string().nullable(),
    raceDateTo: Yup.string()
      .nullable()
      .test(
        "is-after-raceDateFrom",
        () =>
          t(
            "validation:qualification_update_status_raceDateTo_after_raceDateFrom"
          ),
        function (value) {
          const { raceDateFrom } = this.parent;
          console.log("raceDateFrom validation", raceDateFrom);
          if (raceDateFrom) {
            return moment(value).isAfter(moment(raceDateFrom));
          }
          return true;
        }
      ),
  });

  return (
    <Formik
      initialValues={{
        raceDateFrom: null,
        raceDateTo: null,
        ageId: null,
      }}
      validationSchema={trophyQualificationFilterSchema}
      onSubmit={(data, { setErrors, setSubmitting, resetForm }) => {
        console.log("data", data);
        const payload = {
          raceDateFrom: moment(data?.raceDateFrom).format("YYYY-MM-DD"),
          raceDateTo: moment(data?.raceDateTo).format("YYYY-MM-DD"),
          ageId: data?.ageId ? data?.ageId : "",
          beginIndex: 0,
          endIndex: 100,
        };
        console.log("payload", payload);
        // return;
        dispatch(getTrophyQualifiedCamelList(payload) as any);
      }}
    >
      {({ isSubmitting, errors, submitForm, values, setFieldValue }) => (
        <Form autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={12} xl={8} xxl={6}>
              <FormField
                format="DD/MM/YYYY"
                name="raceDateFrom"
                component={Inputs.Datepicker}
                label={t("form:trophy_qualification__label_raceDateFrom")}
                placeholder={t(
                  "form:trophy_qualification__placeholder_raceDateFrom"
                )}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={8} xxl={6}>
              <FormField
                format="DD/MM/YYYY"
                name="raceDateTo"
                component={Inputs.Datepicker}
                label={t("form:trophy_qualification__label_raceDateTo")}
                placeholder={t(
                  "form:trophy_qualification__placeholder_raceDateTo"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={8} xxl={6}>
              <FormField
                showSearch
                name="ageId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelAgeListStatus === "loading"}
                label={t("form:trophy_qualification_label_ageId")}
                placeholder={t("form:trophy_qualification_placeholder_ageId")}
              >
                {camelAgeList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-age-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {item?.name}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={8} xxl={6}>
              <Buttons.Button onClick={submitForm}>
                {t("common:button_text_search")}
              </Buttons.Button>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default FilterForm;
