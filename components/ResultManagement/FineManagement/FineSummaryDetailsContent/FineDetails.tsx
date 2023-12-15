import { useRouter } from "next/router";
import React from "react";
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
import { Checkbox, Col, Divider, Form, Row, Space } from "antd";
import { StyledCheckbox } from "../../../Camel/AgeCheck/style";
import FormField from "../../../FormField";
import Inputs from "../../../Inputs";
import Buttons from "../../../Buttons";
import dayjs from "dayjs";
import { createFine, updateFine } from "../../../../store/slices/fineSlice";
import { createNotification } from "../../../../store/slices/toastNotificationSlice";

function FineDetails() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale, back } = useRouter();

  const { fineSummaryDetails, fineSummaryDetailStatus } = useSelector(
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
      }
    >
      <FormContainer>
        {fineSummaryDetailStatus === "loading" ? (
          <FormLoaderTwo />
        ) : (
          <Formik
            initialValues={{
              HoldResult: fineSummaryDetails?.LabResultDetails?.FineDetails
                ? fineSummaryDetails?.LabResultDetails?.FineDetails?.HoldResult
                  ? "True"
                  : "False"
                : "False",
              IscamelBanned: fineSummaryDetails?.LabResultDetails?.FineDetails
                ? fineSummaryDetails?.LabResultDetails?.FineDetails
                    ?.IscamelBanned
                  ? "True"
                  : "False"
                : "False",
              IsOwnerBanned: fineSummaryDetails?.LabResultDetails?.FineDetails
                ? fineSummaryDetails?.LabResultDetails?.FineDetails
                    ?.IsOwnerBanned
                  ? "True"
                  : "False"
                : "False",
              BanPeriodFrom: fineSummaryDetails?.LabResultDetails?.FineDetails
                ? fineSummaryDetails?.LabResultDetails?.FineDetails
                    ?.BanPeriodFrom
                  ? dayjs(
                      fineSummaryDetails?.LabResultDetails?.FineDetails
                        ?.BanPeriodFrom
                    )
                  : null
                : null,
              BanPeriodTo: fineSummaryDetails?.LabResultDetails?.FineDetails
                ? fineSummaryDetails?.LabResultDetails?.FineDetails?.BanPeriodTo
                  ? dayjs(
                      fineSummaryDetails?.LabResultDetails?.FineDetails
                        ?.BanPeriodTo
                    )
                  : null
                : null,
              AppointmentDate: fineSummaryDetails?.LabResultDetails?.FineDetails
                ? fineSummaryDetails?.LabResultDetails?.FineDetails
                    ?.AppointmentDate
                  ? dayjs(
                      fineSummaryDetails?.LabResultDetails?.FineDetails
                        ?.AppointmentDate
                    )
                  : null
                : null,
              Comment: "",
              FineAmount: fineSummaryDetails?.LabResultDetails?.FineDetails
                ? fineSummaryDetails?.LabResultDetails?.FineDetails?.FineAmount
                : fineSummaryDetails?.LabResultDetails?.RaceResult
                    ?.RegistartionDetails?.Races?.FineAmount
                ? fineSummaryDetails?.LabResultDetails?.RaceResult
                    ?.RegistartionDetails?.Races?.FineAmount
                : "",
            }}
            enableReinitialize
            onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
              const payload = fineSummaryDetails?.LabResultDetails?.FineDetails
                ? {
                    ...data,
                    Id: fineSummaryDetails?.LabResultDetails?.FineDetails?.Id,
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
                    CamelId:
                      fineSummaryDetails?.LabResultDetails?.RaceResult
                        ?.RegistartionDetails?.Camel?.Id,
                    ParticipantId:
                      fineSummaryDetails?.LabResultDetails?.RaceResult
                        ?.RegistartionDetails?.Participants?.Id,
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
                    CamelId:
                      fineSummaryDetails?.LabResultDetails?.RaceResult
                        ?.RegistartionDetails?.Camel?.Id,
                    ParticipantId:
                      fineSummaryDetails?.LabResultDetails?.RaceResult
                        ?.RegistartionDetails?.Participants?.Id,
                  };
              fineSummaryDetails?.LabResultDetails?.FineDetails
                ? updateData(payload, setErrors, resetForm, setSubmitting)
                : saveData(payload, setErrors, resetForm, setSubmitting);
            }}
          >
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
                          ? fineSummaryDetails?.LabResultDetails?.RaceResult
                              ?.RegistartionDetails?.Camel?.CamelNameA
                          : fineSummaryDetails?.LabResultDetails?.RaceResult
                              ?.RegistartionDetails?.Camel?.CamelNameE}
                      </DetailValue>
                    </DetailItem>
                  </Col>
                  <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
                    <DetailItem>
                      <DetailLabel>
                        {t("form:lab_test_update_label_MicrochipNumber")}
                      </DetailLabel>
                      <DetailValue>
                        {
                          fineSummaryDetails?.LabResultDetails?.RaceResult
                            ?.RegistartionDetails?.Camel?.MicrochipNumber
                        }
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
                          ? fineSummaryDetails?.LabResultDetails?.RaceResult
                              ?.RegistartionDetails?.Participants
                              ?.ParticipantNameA
                          : fineSummaryDetails?.LabResultDetails?.RaceResult
                              ?.RegistartionDetails?.Participants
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
                          fineSummaryDetails?.LabResultDetails?.RaceResult
                            ?.RegistartionDetails?.Participants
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
                      </DetailValue>
                    </DetailItem>
                  </Col>
                </Row>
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
                      placeholder={t("form:banned_camel_placeholder_PeriodTo")}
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
                      <Buttons.Button
                        onClick={submitForm}
                        loading={isSubmitting}
                      >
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
