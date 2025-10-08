import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import { Formik } from "formik";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import FormField from "../../../FormField";
import Inputs from "../../../Inputs";
import * as Yup from "yup";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";
import {
  createFinePayment,
  getFineDetailById,
} from "../../../../store/slices/fineSlice";
import {
  formModalTwoToggler,
  getFinePaymentCategory,
  getFinePaymentType,
  getLocalizedStringByCode,
} from "../../../../store/slices/commonSlice";
import Buttons from "../../../Buttons";
import dayjs from "dayjs";

function FinePaymentForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const locale = router?.locale;

  const [paidAmountExceededModalVisible, setPaidAmountExceededModalVisible] =
    useState(false);

  useEffect(() => {
    dispatch(getFinePaymentCategory({}) as any);
    dispatch(getFinePaymentType({}) as any);
  }, [dispatch]);

  const {
    finePaymentCategoryList,
    finePaymentCategoryListStatus,
    finePaymentTypeList,
    finePaymentTypeListStatus,
  } = useSelector((state: any) => state.common);
  const { fineSummaryDetails } = useSelector((state: any) => state.fine);

  const finePaymentSchema = Yup.object().shape({
    PaidDate: Yup.string()
      .required(() => t("validation:fine_payment_PaidDate_required"))
      .nullable(),
    PaidBy: Yup.string()
      .required(() => t("validation:fine_payment_PaidBy_required"))
      .nullable(),
    PayCategory: Yup.string().required(() =>
      t("validation:fine_payment_PayCategory_required")
    ),
    PayType: Yup.string().required(() =>
      t("validation:fine_payment_PayType_required")
    ),
    MobileNumber: Yup.string()
      .nullable()
      .matches(/^[0-9+\-\s()]*$/, () =>
        t("validation:fine_payment_MobileNumber_type")
      ),
    PaidAmount: Yup.number()
      .required(() => t("validation:fine_payment_PaidAmount_required"))
      .typeError(() => t("validation:fine_payment_PaidAmount_type")),
  });

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createFinePayment(data) as any);
    setSubmitting(false);
    if (createFinePayment.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:fine_detail_fine_payment_create_success"),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
      dispatch(
        getFineDetailById({
          fineId: router?.query?.FineId,
        }) as any
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        PaidBy: "",
        PaidDate: "",
        PayType: null,
        PaidAmount: "",
        MobileNumber: "",
        PayCategory: null,
        TransactionRef: "",
      }}
      validationSchema={finePaymentSchema}
      onSubmit={async (data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          ...data,
          FineId: router?.query?.FineId,
          PaidDate: dayjs(data.PaidDate).format("YYYY-MM-DD"),
        };
        if (
          parseInt(fineSummaryDetails?.PaidAmount) +
            parseInt(payload.PaidAmount) >
          parseInt(fineSummaryDetails?.FineAmount)
        ) {
          setSubmitting(false);
          const message = await dispatch(
            getLocalizedStringByCode({
              resourceCode: "SMR_RCS_FND_MSG_PAY_AMNT_EXCEED",
            }) as any
          );
          dispatch(
            createNotification({
              message: message?.payload?.data,
              type: "warning",
            })
          );
          return;
        } else {
          saveData(payload, setErrors, resetForm, setSubmitting);
        }
      }}
    >
      {({ submitForm, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="PayCategory"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                allowClear
                loading={finePaymentCategoryListStatus === "loading"}
                label={t("form:fine_payment_label_PayCategory")}
                placeholder={t("form:fine_payment_placeholder_PayCategory")}
              >
                {finePaymentCategoryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`fine-payment-category-list-item-${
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
                name="PayType"
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                allowClear
                loading={finePaymentTypeListStatus === "loading"}
                label={t("form:fine_payment_label_PayType")}
                placeholder={t("form:fine_payment_placeholder_PayType")}
              >
                {finePaymentTypeList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`fine-payment-type-list-item-${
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
                component={Inputs.Input}
                name="PaidAmount"
                label={t("form:fine_payment_label_PaidAmount")}
                placeholder={t("form:fine_payment_placeholder_PaidAmount")}
                children={undefined}
                submitButton={undefined}
                maxLength="6"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                format="DD/MM/YYYY"
                name="PaidDate"
                component={Inputs.Datepicker}
                label={t("form:fine_payment_label_PaidDate")}
                placeholder={t("form:fine_payment_placeholder_PaidDate")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="PaidBy"
                label={t("form:fine_payment_label_PaidBy")}
                placeholder={t("form:fine_payment_placeholder_PaidBy")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="MobileNumber"
                label={t("form:fine_payment_label_MobileNumber")}
                placeholder={t("form:fine_payment_placeholder_MobileNumber")}
                children={undefined}
                submitButton={undefined}
                maxLength="15"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.Input}
                name="TransactionRef"
                label={t("form:fine_payment_label_TransactionRef")}
                placeholder={t("form:fine_payment_placeholder_TransactionRef")}
                children={undefined}
                submitButton={undefined}
                maxLength="500"
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                component={Inputs.TextArea}
                name="Remarks"
                label={t("form:fine_payment_label_Remarks")}
                placeholder={t("form:fine_payment_placeholder_Remarks")}
                children={undefined}
                submitButton={undefined}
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

export default FinePaymentForm;
