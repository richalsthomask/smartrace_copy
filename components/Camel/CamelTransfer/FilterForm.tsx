import { Formik } from "formik";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { getCamelTransferType } from "../../../store/slices/commonSlice";
import dayjs from "dayjs";
import {
  getCamelTransferHistory,
  setFilters,
} from "../../../store/slices/camelTransferSlice";
import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";

function FilterForm() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    dispatch(getCamelTransferType({}) as any);
  }, [dispatch]);

  const { camelTransferTypeList, camelTransferTypeListStatus } = useSelector(
    (state: any) => state.common
  );

  return (
    <Formik
      initialValues={{
        periodFrom: null,
        periodTo: null,
        transferType: null,
      }}
      onSubmit={(data) => {
        const payload = {
          transferType: data?.transferType || "",
          periodFrom: data?.periodFrom
            ? dayjs(data?.periodFrom).format("YYYY-MM-DD")
            : "",
          periodTo: data?.periodTo
            ? dayjs(data?.periodTo).format("YYYY-MM-DD")
            : "",
        };
        dispatch(setFilters(payload));
        dispatch(
          getCamelTransferHistory({
            ...payload,
            beginIndex: 0,
            endIndex: 9,
          }) as any
        );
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
                name="transferType"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelTransferTypeListStatus === "loading"}
                label={t("form:camel_transfer_label_transferType")}
                placeholder={t("form:camel_transfer_placeholder_transferType")}
              >
                {camelTransferTypeList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-transfer-type-list-item-${
                      item?.id + "-" + index
                    }`}
                    value={item?.id}
                  >
                    {item?.name}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={6} xxl={6}>
              <Buttons.Button onClick={submitForm}>
                {t("common:button_text_search")}
              </Buttons.Button>
            </Col>
          </Row>
          {/* <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  onClick={() => {
                    resetForm();
                    dispatch(setFilters({}));
                  }}
                  filled={false}
                >
                  {t("common:button_text_clear")}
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
