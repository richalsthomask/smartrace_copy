import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../../../components/CustomCard";
import CardTitle from "../../../CustomCard/CardTitle";
import { FormLoaderTwo } from "../../../Loaders";
import {
  DetailItem,
  DetailLabel,
  DetailValue,
  FormContainer,
} from "../../style";
import { Formik } from "formik";
import {
  Checkbox,
  Col,
  Divider,
  Form,
  Row,
  Space,
  Select as SelectOption,
} from "antd";
import { StyledCheckbox } from "../../../Camel/AgeCheck/style";
import FormField from "../../../FormField";
import Inputs from "../../../Inputs";
import Buttons from "../../../Buttons";
import dayjs from "dayjs";
import { createFine, updateFine } from "../../../../store/slices/fineSlice";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";
import {
  getFineCategory,
  getFineReason,
} from "../../../../store/slices/commonSlice";
import * as Yup from "yup";

function FineDetails() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale, back } = useRouter();

  useEffect(() => {
    dispatch(getFineCategory({}) as any);
    dispatch(getFineReason({}) as any);
  }, [dispatch]);

  const fineSummarySchema = Yup.object().shape({
    FineAmount: Yup.number()
      .required(() => t("validation:races_FineAmount_required"))
      .typeError(() => t("validation:races_FineAmount_type")),
  });

  const {
    fineCategoryList,
    fineCategoryListStatus,
    fineReasonList,
    fineReasonListStatus,
  } = useSelector((state: any) => state.common);

  const { fineSummaryDetails, fineSummaryDetailsStatus } = useSelector(
    (state: any) => state.fine
  );

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createFine(data) as any);
    setSubmitting(false);
    if (createFine.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:lab_test_fine_created_successfully"),
          type: "success",
        })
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
    const resultAction = await dispatch(updateFine(data) as any);
    setSubmitting(false);
    if (updateFine.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:lab_test_fine_updated_successfully"),
          type: "success",
        })
      );
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Card
      title={
        <CardTitle
          title={t("common:lab_test_fine_details_card_title")}
          subTitle={false}
        />
      }>
      <FormContainer>
        {fineSummaryDetailsStatus === "loading" ? (
          <FormLoaderTwo />
        ) : (
          <Formik
            initialValues={{
              HoldResult: fineSummaryDetails
                ? fineSummaryDetails?.HoldResult
                  ? "True"
                  : "False"
                : "False",
              IscamelBanned: fineSummaryDetails
                ? fineSummaryDetails?.IscamelBanned
                  ? "True"
                  : "False"
                : "False",
              IsOwnerBanned: fineSummaryDetails
                ? fineSummaryDetails?.IsOwnerBanned
                  ? "True"
                  : "False"
                : "False",
              BanPeriodFrom: fineSummaryDetails
                ? fineSummaryDetails?.BanPeriodFrom
                  ? dayjs(fineSummaryDetails?.BanPeriodFrom)
                  : null
                : null,
              BanPeriodTo: fineSummaryDetails
                ? fineSummaryDetails?.BanPeriodTo
                  ? dayjs(fineSummaryDetails?.BanPeriodTo)
                  : null
                : null,
              AppointmentDate: fineSummaryDetails
                ? fineSummaryDetails?.AppointmentDate
                  ? dayjs(fineSummaryDetails?.AppointmentDate)
                  : null
                : null,
              Category: fineSummaryDetails
                ? fineSummaryDetails?.Category
                : null,
              Reason: fineSummaryDetails ? fineSummaryDetails?.Reason : null,
              Comment: fineSummaryDetails ? fineSummaryDetails?.Comment : "",
              FineAmount: fineSummaryDetails
                ? fineSummaryDetails?.FineAmount
                : "",
            }}
            enableReinitialize
            validationSchema={fineSummarySchema}
            onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
              const payload = fineSummaryDetails
                ? {
                    ...data,
                    Id: fineSummaryDetails?.Id,
                    FineType: 1,
                    Team: 1,
                    Category: 1,
                    Reason: 2,
                    AppointmentDate: dayjs(data.AppointmentDate).format(
                      "YYYY-MM-DD"
                    ),
                    BanPeriodFrom: dayjs(data.BanPeriodFrom).format(
                      "YYYY-MM-DD"
                    ),
                    BanPeriodTo: dayjs(data.BanPeriodTo).format("YYYY-MM-DD"),
                    LabResultId: fineSummaryDetails?.LabResultDetails?.Id,
                    CamelId: fineSummaryDetails?.CamelDetails?.Id,
                    ParticipantId: fineSummaryDetails?.ParticipantDetails?.Id,
                  }
                : {
                    ...data,
                    FineType: 1,
                    Team: 1,
                    Category: 1,
                    Reason: 2,
                    AppointmentDate: dayjs(data.AppointmentDate).format(
                      "YYYY-MM-DD"
                    ),
                    BanPeriodFrom: dayjs(data.BanPeriodFrom).format(
                      "YYYY-MM-DD"
                    ),
                    BanPeriodTo: dayjs(data.BanPeriodTo).format("YYYY-MM-DD"),
                    LabResultId: fineSummaryDetails?.LabResultDetails?.Id,
                    CamelId: fineSummaryDetails?.CamelDetails?.Id,
                    ParticipantId: fineSummaryDetails?.ParticipantDetails?.Id,
                  };
              fineSummaryDetails
                ? updateData(payload, setErrors, resetForm, setSubmitting)
                : saveData(payload, setErrors, resetForm, setSubmitting);
            }}>
            {({ submitForm, values, isSubmitting, setFieldValue }) => (
              <Form layout="vertical" autoComplete="off">
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_CamelName")}
                      </DetailLabel>
                      <DetailValue>
                        {locale === "ar"
                          ? fineSummaryDetails?.CamelDetails?.CamelNameA
                          : fineSummaryDetails?.CamelDetails?.CamelNameE}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_MicrochipNumber")}
                      </DetailLabel>
                      <DetailValue>
                        {fineSummaryDetails?.CamelDetails?.MicroChipNo}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_ParticipantName")}
                      </DetailLabel>
                      <DetailValue>
                        {locale === "ar"
                          ? fineSummaryDetails?.ParticipantDetails
                              ?.ParticipantNameA
                          : fineSummaryDetails?.ParticipantDetails
                              ?.ParticipantNameE}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_ParticipantNumber")}
                      </DetailLabel>
                      <DetailValue>
                        {
                          fineSummaryDetails?.ParticipantDetails
                            ?.ParticipantNumber
                        }
                      </DetailValue>
                    </DetailItem>
                  </Col>
                </Row>
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_HoldResult")}
                      </DetailLabel>
                      <DetailValue>
                        <StyledCheckbox
                          style={{
                            margin: 0,
                          }}>
                          <Checkbox
                            checked={values?.HoldResult === "True"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("HoldResult", "True");
                              } else {
                                setFieldValue("HoldResult", "False");
                              }
                            }}></Checkbox>
                        </StyledCheckbox>
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_IscamelBanned")}
                      </DetailLabel>
                      <DetailValue>
                        <StyledCheckbox
                          style={{
                            margin: 0,
                          }}>
                          <Checkbox
                            checked={values?.IscamelBanned === "True"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("IscamelBanned", "True");
                              } else {
                                setFieldValue("IscamelBanned", "False");
                              }
                            }}></Checkbox>
                        </StyledCheckbox>
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_IsOwnerBanned")}
                      </DetailLabel>
                      <DetailValue>
                        <StyledCheckbox
                          style={{
                            margin: 0,
                          }}>
                          <Checkbox
                            checked={values?.IsOwnerBanned === "True"}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("IsOwnerBanned", "True");
                              } else {
                                setFieldValue("IsOwnerBanned", "False");
                              }
                            }}></Checkbox>
                        </StyledCheckbox>
                      </DetailValue>
                    </DetailItem>
                  </Col>
                </Row>
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      showSearch
                      name="Category"
                      validateStatus={false}
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      // allowClear
                      loading={fineCategoryListStatus === "loading"}
                      label={t("form:fine_payment_label_Category")}
                      placeholder={t("form:fine_payment_placeholder_Category")}>
                      {fineCategoryList?.map((item: any, index: any) => (
                        <SelectOption.Option
                          key={`fine-payment-category-list-item-${
                            item?.id + "-" + item?.name + index
                          }`}
                          value={item?.id}>
                          {item?.name}
                        </SelectOption.Option>
                      ))}
                    </FormField>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      showSearch
                      name="Reason"
                      validateStatus={false}
                      submitButton={undefined}
                      component={Inputs.Select}
                      optionFilterProp="children"
                      allowClear
                      loading={fineReasonListStatus === "loading"}
                      label={t("form:fine_payment_label_Reason")}
                      placeholder={t("form:fine_payment_placeholder_Reason")}>
                      {fineReasonList?.map((item: any, index: any) => (
                        <SelectOption.Option
                          key={`fine-payment-category-list-item-${
                            item?.id + "-" + item?.name + index
                          }`}
                          value={item?.id}>
                          {item?.name}
                        </SelectOption.Option>
                      ))}
                    </FormField>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      format="DD/MM/YYYY"
                      name="BanPeriodFrom"
                      component={Inputs.Datepicker}
                      label={t("form:banned_camel_label_PeriodFrom")}
                      placeholder={t(
                        "form:banned_camel_placeholder_PeriodFrom"
                      )}
                      children={undefined}
                      submitButton={undefined}
                      validateStatus={false}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      format="DD/MM/YYYY"
                      name="BanPeriodTo"
                      component={Inputs.Datepicker}
                      label={t("form:banned_camel_label_PeriodTo")}
                      placeholder={t("form:banned_camel_placeholder_PeriodTo")}
                      children={undefined}
                      submitButton={undefined}
                      validateStatus={false}
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      component={Inputs.Input}
                      name="FineAmount"
                      label={t("form:races_label_FineAmount")}
                      placeholder={t("form:races_placeholder_FineAmount")}
                      children={undefined}
                      submitButton={undefined}
                      maxLength="6"
                    />
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <FormField
                      format="DD/MM/YYYY"
                      name="AppointmentDate"
                      component={Inputs.Datepicker}
                      label={t(
                        "form:age_breed_check_appointment_label_AppointmentDate"
                      )}
                      placeholder={t(
                        "form:age_breed_check_appointment_placeholder_AppointmentDate"
                      )}
                      children={undefined}
                      submitButton={undefined}
                      validateStatus={false}
                    />
                  </Col>
                </Row>
                <Row gutter={[16, 8]}>
                  <Col xs={24} sm={24} md={24} lg={12} xl={24} xxl={24}>
                    <FormField
                      component={Inputs.TextArea}
                      name="Comment"
                      label={t("form:lab_test_update_label_FineComment")}
                      placeholder={t(
                        "form:lab_test_update_placeholder_FineComment"
                      )}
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
                          back();
                        }}>
                        {t("common:button_text_cancel")}
                      </Buttons.Button>
                      <Buttons.Button
                        onClick={submitForm}
                        loading={isSubmitting}>
                        {t("common:button_text_save")}
                      </Buttons.Button>
                    </Space>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        )}
      </FormContainer>
    </Card>
  );
}

export default FineDetails;
