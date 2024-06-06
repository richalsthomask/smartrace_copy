import {
  Col,
  Divider,
  Form,
  Row,
  Select as SelectOption,
  Skeleton,
  Space,
} from "antd";
import { Formik } from "formik";
import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useRouter } from "next/router";
import _ from "lodash";
import {
  getRegistrationByNeckNumber,
  resetRegistrationByNeckNumber,
  swapRegistration,
} from "../../../store/slices/raceResultSlice";
import { DetailItem, Label, Value } from "../../Camel/style";
import Buttons from "../../Buttons";
import {
  formModalTwoToggler,
  getLocalizedStringByCode,
} from "../../../store/slices/commonSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function SwapRegistrationForm({
  selectedRound,
  selectedEventId,
  selectedRaceId,
}: {
  selectedRound: any;
  selectedEventId: any;
  selectedRaceId: any;
}) {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { locale } = useRouter();

  const { roundListByRace } = useSelector((state: any) => state.events);
  const { registrationByNeckNumber, registrationByNeckNumberStatus } =
    useSelector((state: any) => state.raceResult);

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(swapRegistration(data) as any);
    setSubmitting(false);
    if (swapRegistration.fulfilled.match(resultAction)) {
      const messageCode =
        resultAction?.payload?.data > 0
          ? "SMR_RCS_RES_CFM_SWAP_SUCCESS"
          : "SMR_RCS_RES_CFM_SWAP_FAILED";
      const message = await dispatch(
        getLocalizedStringByCode({ resourceCode: messageCode }) as any
      );
      dispatch(
        createNotification({
          message:
            message?.payload?.data ||
            t("common:race_result_round_swap_successfully"),
          type:
            messageCode === "SMR_RCS_RES_CFM_SWAP_SUCCESS"
              ? "success"
              : "error",
        })
      );
      resetForm();
      dispatch(formModalTwoToggler(false));
      dispatch(resetRegistrationByNeckNumber());
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Formik
      initialValues={{
        roundId: null,
        MoveToRound:
          locale === "ar"
            ? selectedRound?.RoundNameA
            : selectedRound?.RoundNameE,
      }}
      enableReinitialize={selectedRound}
      onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
        const payload = {
          CopyFromRegistrationId: registrationByNeckNumber?.IdLong,
          EventId: selectedEventId,
          RaceId: selectedRaceId,
          RoundId: selectedRound?.IdLong,
        };
        saveData(payload, setErrors, resetForm, setSubmitting);
      }}>
      {({ submitForm, values, isSubmitting }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                name="MoveToRound"
                component={Inputs.Input}
                disabled
                label={t(
                  "form:race_result_update_create_result_label_MoveToRound"
                )}
                placeholder={t(
                  "form:race_result_update_create_result_placeholder_MoveToRound"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                showSearch
                name="roundId"
                submitButton={undefined}
                validateStatus={false}
                component={Inputs.Select}
                optionFilterProp="children"
                label={t(
                  "form:race_result_update_create_result_label_MoveFromRound"
                )}
                placeholder={t(
                  "form:race_result_update_create_result_placeholder_MoveFromRound"
                )}>
                {roundListByRace?.map((item: any, index: any) => (
                  <SelectOption.Option
                    disabled={selectedRound?.IdLong == item?.IdLong}
                    key={`rounds-for-race-list-item-${
                      item?.Id + "-" + item?.RoundNameA + index
                    }`}
                    value={item?.IdLong}>
                    {locale === "ar" ? item?.RoundNameA : item?.RoundNameE}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <FormField
                name="neckNumber"
                component={Inputs.Input}
                label={t(
                  "form:race_result_update_create_result_label_neckNumber"
                )}
                placeholder={t(
                  "form:race_result_update_create_result_placeholder_neckNumber"
                )}
                children={undefined}
                submitButton={undefined}
                onPressEnter={(e: any) => {
                  dispatch(
                    getRegistrationByNeckNumber({
                      roundId: values?.roundId,
                      neckNumber: e.target.value,
                    }) as any
                  );
                }}
              />
            </Col>
          </Row>
          {registrationByNeckNumberStatus === "loading" ? null : (
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <DetailItem>
                  <Label>
                    {t("common:self_training_camel_details_label_CamelName")}
                  </Label>
                  <Value>
                    {registrationByNeckNumber?.Camel?.CamelDisplayName || "-"}
                  </Value>
                </DetailItem>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <DetailItem>
                  <Label>{t("form:race_result_round_swap_participant")}</Label>
                  <Value>
                    {registrationByNeckNumber?.Participants
                      ?.ParticipantNumber || "-"}{" "}
                    -{" "}
                    {locale === "ar"
                      ? registrationByNeckNumber?.Participants
                          ?.ParticipantNameA ||
                        registrationByNeckNumber?.Participants?.ParticipantNameE
                      : registrationByNeckNumber?.Participants
                          ?.ParticipantNameE ||
                        registrationByNeckNumber?.Participants
                          ?.ParticipantNameA}
                  </Value>
                </DetailItem>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <DetailItem>
                  <Label>{t("form:race_result_round_swap_trainer")}</Label>
                  <Value>
                    {registrationByNeckNumber?.Trainer?.ParticipantNumber ||
                      "-"}{" "}
                    -{" "}
                    {locale === "ar"
                      ? registrationByNeckNumber?.Trainer?.ParticipantNameA ||
                        registrationByNeckNumber?.Trainer?.ParticipantNameE
                      : registrationByNeckNumber?.Trainer?.ParticipantNameE ||
                        registrationByNeckNumber?.Trainer?.ParticipantNameA}
                  </Value>
                </DetailItem>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <DetailItem>
                  <Label>
                    {t("common:self_training_camel_details_label_Age")}
                  </Label>
                  <Value>
                    {registrationByNeckNumber?.Camel?.AgeName || "-"}
                  </Value>
                </DetailItem>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <DetailItem>
                  <Label>
                    {t("common:banned_camel_details_label_GenderName")}
                  </Label>
                  <Value>
                    {registrationByNeckNumber?.Camel?.GenderName || "-"}
                  </Value>
                </DetailItem>
              </Col>
            </Row>
          )}
          <Divider />
          <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  filled={false}
                  onClick={() => {
                    dispatch(formModalTwoToggler(false));
                    dispatch(resetRegistrationByNeckNumber());
                  }}>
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

export default SwapRegistrationForm;
