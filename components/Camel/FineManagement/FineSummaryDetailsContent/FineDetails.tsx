import { useRouter } from "next/router";
import React, { Fragment, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../../../components/CustomCard";
import CardTitle from "../../../CustomCard/CardTitle";
import { FormLoaderTwo } from "../../../Loaders";
import { Formik } from "formik";
import {
  Checkbox,
  Col,
  Divider,
  Form,
  Row,
  Space,
  Select as SelectOption,
  Skeleton,
} from "antd";
import { StyledCheckbox } from "../../../Camel/AgeCheck/style";
import FormField from "../../../FormField";
import Inputs from "../../../Inputs";
import Buttons from "../../../Buttons";
import dayjs from "dayjs";
import { createFine, updateFine } from "../../../../store/slices/fineSlice";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";
import {
  DetailItem,
  DetailLabel,
  DetailValue,
  FormContainer,
} from "../../../ResultManagement/style";
import {
  getFineCategory,
  getFineReason,
  getLocalizedStringByCode,
} from "../../../../store/slices/commonSlice";
import useCreateEditDeleteAccess from "../../../../hooks/useCreateEditDeleteAccess";
import _ from "lodash";
import * as Yup from "yup";
import ReadOnlyTextField from "../../../ReadOnlyTextField";
import Modal from "../../../CustomModal";

function FineDetails() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const formikRef = useRef<any>();
  const { locale, back, reload, pathname } = useRouter();

  useEffect(() => {
    dispatch(getFineCategory({}) as any);
    dispatch(getFineReason({}) as any);
  }, [dispatch]);

  const [holdResultCheckedModalVisible, setHoldResultCheckedModalVisible] =
    useState(false);
  const [payloadForSavingFine, setPayloadForSavingFine] = useState<any>(null);
  const [btnLoading, setBtnLoading] = useState(false);

  const {
    fineCategoryList,
    fineCategoryListStatus,
    fineReasonList,
    fineReasonListStatus,
  } = useSelector((state: any) => state.common);

  const { fineSummaryDetails, fineSummaryDetailsStatus } = useSelector(
    (state: any) => state.fine
  );
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const fineSummarySchema = Yup.object().shape({
    FineAmount: Yup.number()
      .required(() => t("validation:races_FineAmount_required"))
      .typeError(() => t("validation:races_FineAmount_type")),
    Category: Yup.string()
      .required(() => t("validation:races_Category_required"))
      .nullable(),
    Reason: Yup.string()
      .required(() => t("validation:races_Reason_required"))
      .nullable(),
    BanPeriodFrom: Yup.string()
      .required(() => t("validation:races_BanPeriodFrom_required"))
      .nullable(),
    BanPeriodTo: Yup.string()
      .required(() => t("validation:races_BanPeriodTo_required"))
      .nullable(),
  });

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
    setBtnLoading(false);
    setHoldResultCheckedModalVisible(false);
    setPayloadForSavingFine(false);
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
    setBtnLoading(false);
    setHoldResultCheckedModalVisible(false);
    setPayloadForSavingFine(false);
  };

  return (
    <Fragment>
      <Card
        title={
          <CardTitle
            title={t("common:lab_test_fine_details_card_title")}
            subTitle={false}
          />
        }
      >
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
                Comment: fineSummaryDetails ? fineSummaryDetails?.Comment : "",
                FineAmount: fineSummaryDetails
                  ? fineSummaryDetails?.FineAmount
                  : "",
                Category: fineSummaryDetails
                  ? fineSummaryDetails?.Category
                  : null,
                Reason: fineSummaryDetails ? fineSummaryDetails?.Reason : null,
                Team: 3,
              }}
              enableReinitialize
              validationSchema={fineSummarySchema}
              innerRef={formikRef}
              onSubmit={async (
                data,
                { setErrors, resetForm, setSubmitting }
              ) => {
                const payload = fineSummaryDetails
                  ? {
                      ...data,
                      Id: fineSummaryDetails?.Id,
                      FineType: 3,
                      Team: 3,
                      Category: data?.Category,
                      Reason: data?.Reason,
                      AppointmentDate: data.AppointmentDate
                        ? dayjs(data.AppointmentDate).format("YYYY-MM-DD")
                        : "",
                      BanPeriodFrom: data.BanPeriodFrom
                        ? dayjs(data.BanPeriodFrom).format("YYYY-MM-DD")
                        : "",
                      BanPeriodTo: data.BanPeriodTo
                        ? dayjs(data.BanPeriodTo).format("YYYY-MM-DD")
                        : "",
                      LabResultId: "",
                      CamelId: fineSummaryDetails?.CamelDetails?.CamelId,
                      ParticipantId: fineSummaryDetails?.ParticipantDetails?.Id,
                    }
                  : {
                      ...data,
                      FineType: 3,
                      Team: 3,
                      Category: data?.Category,
                      Reason: data?.Reason,
                      AppointmentDate: data.AppointmentDate
                        ? dayjs(data.AppointmentDate).format("YYYY-MM-DD")
                        : "",
                      BanPeriodFrom: data.BanPeriodFrom
                        ? dayjs(data.BanPeriodFrom).format("YYYY-MM-DD")
                        : "",
                      BanPeriodTo: data.BanPeriodTo
                        ? dayjs(data.BanPeriodTo).format("YYYY-MM-DD")
                        : "",
                      LabResultId: "",
                      CamelId: fineSummaryDetails?.CamelDetails?.CamelId,
                      ParticipantId: fineSummaryDetails?.ParticipantDetails?.Id,
                    };
                if (payload?.HoldResult === "True") {
                  await dispatch(
                    getLocalizedStringByCode({
                      resourceCode: "SMR_RCS_FND_CNF_RESULT_HOLD_NOTIFY_CSTMR",
                    }) as any
                  );
                  setHoldResultCheckedModalVisible(true);
                  setSubmitting(false);
                  setPayloadForSavingFine(payload);
                  return;
                } else {
                  fineSummaryDetails
                    ? updateData(payload, setErrors, resetForm, setSubmitting)
                    : saveData(payload, setErrors, resetForm, setSubmitting);
                }
              }}
            >
              {({ submitForm, values, isSubmitting, setFieldValue }) => (
                <Form layout="vertical" autoComplete="off">
                  <Row gutter={[16, 8]}>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <FormField
                        showSearch
                        name="Category"
                        submitButton={undefined}
                        component={Inputs.Select}
                        optionFilterProp="children"
                        allowClear
                        loading={fineCategoryListStatus === "loading"}
                        label={t("form:fine_payment_label_Category")}
                        placeholder={t(
                          "form:fine_payment_placeholder_Category"
                        )}
                      >
                        {fineCategoryList?.map((item: any, index: any) => (
                          <SelectOption.Option
                            key={`fine-payment-category-list-item-${
                              item?.id + "-" + item?.name + index
                            }`}
                            value={item?.id}
                          >
                            {locale === "ar"
                              ? item?.arabicName
                              : item?.englishName}
                          </SelectOption.Option>
                        ))}
                      </FormField>
                    </Col>
                  </Row>
                  <Row gutter={[16, 8]}>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <ReadOnlyTextField
                        label={t("form:lab_test_update_label_CamelName")}
                        value={
                          locale === "ar"
                            ? fineSummaryDetails?.CamelDetails?.CamelNameA
                            : fineSummaryDetails?.CamelDetails?.CamelNameE
                        }
                      />
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <ReadOnlyTextField
                        label={t("common:age_check_details_micropchipNumber")}
                        value={
                          fineSummaryDetails?.CamelDetails?.MicroChipNo || "-"
                        }
                      />
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <ReadOnlyTextField
                        label={t("common:age_check_details_Participant")}
                        value={
                          locale === "ar"
                            ? fineSummaryDetails?.ParticipantDetails
                                ?.ParticipantNameA
                            : fineSummaryDetails?.ParticipantDetails
                                ?.ParticipantNameE
                        }
                      />
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <ReadOnlyTextField
                        label={t(
                          "common:breed_check_details_ParticipantNumber"
                        )}
                        value={
                          fineSummaryDetails?.ParticipantDetails
                            ?.DisplayParticipantNumber || ""
                        }
                      />
                    </Col>
                  </Row>
                  <Row gutter={[16, 8]}>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <DetailItem>
                        <DetailLabel>
                          {t("form:lab_test_update_label_HoldResult")}
                          {/* </DetailLabel>
                        <DetailValue> */}
                          <StyledCheckbox
                            style={{
                              margin: 0,
                            }}
                          >
                            <Checkbox
                              checked={values?.HoldResult === "True"}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFieldValue("HoldResult", "True");
                                } else {
                                  setFieldValue("HoldResult", "False");
                                }
                              }}
                            ></Checkbox>
                          </StyledCheckbox>
                        </DetailLabel>
                      </DetailItem>
                    </Col>
                  </Row>
                  <Row gutter={[16, 8]}>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <DetailItem>
                        <DetailLabel>
                          {t("form:lab_test_update_label_IscamelBanned")}
                          {/* </DetailLabel>
                        <DetailValue> */}
                          <StyledCheckbox
                            style={{
                              margin: 0,
                            }}
                          >
                            <Checkbox
                              checked={values?.IscamelBanned === "True"}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFieldValue("IscamelBanned", "True");
                                } else {
                                  setFieldValue("IscamelBanned", "False");
                                }
                              }}
                            ></Checkbox>
                          </StyledCheckbox>
                        </DetailLabel>
                      </DetailItem>
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <DetailItem>
                        <DetailLabel>
                          {t("form:lab_test_update_label_IsOwnerBanned")}
                          {/* </DetailLabel>
                        <DetailValue> */}
                          <StyledCheckbox
                            style={{
                              margin: 0,
                            }}
                          >
                            <Checkbox
                              checked={values?.IsOwnerBanned === "True"}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFieldValue("IsOwnerBanned", "True");
                                } else {
                                  setFieldValue("IsOwnerBanned", "False");
                                }
                              }}
                            ></Checkbox>
                          </StyledCheckbox>
                        </DetailLabel>
                      </DetailItem>
                    </Col>
                  </Row>
                  <Row gutter={[16, 8]}></Row>
                  <Row gutter={[16, 8]}>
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
                      />
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <FormField
                        format="DD/MM/YYYY"
                        name="BanPeriodTo"
                        component={Inputs.Datepicker}
                        label={t("form:banned_camel_label_PeriodTo")}
                        placeholder={t(
                          "form:banned_camel_placeholder_PeriodTo"
                        )}
                        children={undefined}
                        submitButton={undefined}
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
                        number={true}
                      />
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <ReadOnlyTextField
                        label={t("form:races_label_PaidAmount")}
                        value={fineSummaryDetails?.PaidAmount || 0}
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
                      />
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                      <FormField
                        showSearch
                        name="Reason"
                        submitButton={undefined}
                        component={Inputs.Select}
                        optionFilterProp="children"
                        allowClear
                        loading={fineReasonListStatus === "loading"}
                        label={t("form:fine_payment_label_Reason")}
                        placeholder={t("form:fine_payment_placeholder_Reason")}
                      >
                        {fineReasonList?.map((item: any, index: any) => (
                          <SelectOption.Option
                            key={`fine-payment-category-list-item-${
                              item?.id + "-" + item?.name + index
                            }`}
                            value={item?.id}
                          >
                            {locale === "ar"
                              ? item?.arabicName
                              : item?.englishName}
                          </SelectOption.Option>
                        ))}
                      </FormField>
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
                          }}
                        >
                          {t("common:button_text_cancel")}
                        </Buttons.Button>
                        {useCreateEditDeleteAccess(
                          _.join(_.slice(_.split(pathname, "/"), 1, 3), "/"),
                          "Edit"
                        ) && fineSummaryDetails?.Team == 3 ? (
                          <Buttons.Button
                            onClick={() => {
                              reload();
                            }}
                            filled={false}
                          >
                            {t("common:button_text_refresh")}
                          </Buttons.Button>
                        ) : null}
                        {useCreateEditDeleteAccess(
                          _.join(_.slice(_.split(pathname, "/"), 1, 3), "/"),
                          "Edit"
                        ) && fineSummaryDetails?.Team == 3 ? (
                          <Buttons.Button
                            onClick={submitForm}
                            loading={isSubmitting}
                          >
                            {t("common:button_text_save")}
                          </Buttons.Button>
                        ) : null}
                      </Space>
                    </Col>
                  </Row>
                </Form>
              )}
            </Formik>
          )}
        </FormContainer>
      </Card>
      <Modal
        title={t("common:popup_confirm_alert_text")}
        footer={false}
        open={holdResultCheckedModalVisible}
        onCancel={() => {
          setHoldResultCheckedModalVisible(false);
        }}
        width={600}
        destroyOnClose={true}
        maskClosable={false}
      >
        {localizedStringByCodeStatus === "loading" ? (
          <Skeleton paragraph active />
        ) : (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
            }}
          >
            <div
              style={{
                marginBottom: "30px",
                alignSelf: "flex-start",
              }}
            >
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  color: "#8F8F8F",
                }}
              >
                {localizedStringByCode}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignSelf: "flex-end",
                marginTop: "auto",
              }}
            >
              <Space>
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    setHoldResultCheckedModalVisible(false);
                  }}
                >
                  {t("common:statuses_text_no")}
                </Buttons.Button>
                <Buttons.Button
                  loading={btnLoading}
                  onClick={() => {
                    fineSummaryDetails
                      ? updateData(
                          payloadForSavingFine,
                          formikRef?.current?.setErrors,
                          formikRef?.current?.resetForm,
                          formikRef?.current?.setSubmitting
                        )
                      : saveData(
                          payloadForSavingFine,
                          formikRef?.current?.setErrors,
                          formikRef?.current?.resetForm,
                          formikRef?.current?.setSubmitting
                        );
                  }}
                >
                  {t("common:statuses_text_yes")}
                </Buttons.Button>
              </Space>
            </div>
          </div>
        )}
      </Modal>
    </Fragment>
  );
}

export default FineDetails;
