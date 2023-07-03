import * as Yup from "yup";
import moment from "moment";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import FormField from "../../FormField";
import React, { useState } from "react";
import { FormLoader } from "../../Loaders";
import { useTranslation } from "react-i18next";
import { Label, SwitchWrapper } from "../style";
import { ENDINDEX } from "../../../lib/constants";
import Switch from "../../../components/CustomSwitch";
import { useDispatch, useSelector } from "react-redux";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import {
  formModalToggler,
  getParticipantSearchList,
} from "../../../store/slices/commonSlice";
import _ from "lodash";

function SearchCamelForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState<string | null>(null);

  const { camel, camelFetchingStatus } = useSelector(
    (state: any) => state.camel
  );
  const {
    participantsList,
    participantListStatus,
    camelAgeList,
    camelAgeListStatus,
    camelCategoryList,
    camelCategoryListStatus,
    camelGenderListStatus,
    camelGenderList,
    camelStatusListStatus,
    camelStatusList,
  } = useSelector((state: any) => state.common);

  const searchCamelSchema = Yup.object().shape({
    CamelNameE: Yup.string().required(() =>
      t("validation:smart_race_configuration_CamelNameE_required")
    ),
  });

  console.log("camelAgeListStatus", camelAgeList);
  console.log("camelGenderList", camelGenderList);
  console.log("camelCategoryList", camelCategoryList);

  const handleParticipantPopupScroll = async (
    e: React.UIEvent<HTMLDivElement>
  ) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getParticipantSearchList({
          searchText: searchText,
          beginIndex: participantsList?.length, // Update with appropriate values
          endIndex: participantsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleParticipantSearch = async (value: string) => {
    setTimeout(async () => {
      await dispatch(
        getParticipantSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 1000);
    setSearchText(value);
    // Call your API with the search text
  };

  const handleParticipantSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getParticipantSearchList({
        searchText: "",
        beginIndex: 0,
        endIndex: ENDINDEX,
      }) as any // Add type assertion if needed
    );
  };

  const setParticipantValue = (type: string) => {
    let participant: any = null;
    if (type === "participant") {
      const participantId = camel?.ParticipantId;
      participant = _.find(participantsList, {
        ParticipantId: participantId,
      });
      console.log("participant", participant);
    } else {
      const trainertId = camel?.TrainerId;
      participant = _.find(participantsList, {
        ParticipantId: trainertId,
      });
    }
    return participant
      ? participant?.CountryOfRegistrationCode +
          "-" +
          participant?.ParticipantNumber
      : null;
  };

  return camelFetchingStatus === "loading" ? (
    <FormLoader />
  ) : (
    <Formik
      initialValues={{
        CamelNameE: camel ? camel?.CamelNameE : "",
        CamelNameA: camel ? camel?.CamelNameA : "",
        ParticipantNumber: camel ? setParticipantValue("participant") : null,
        TrainerNumber: camel ? setParticipantValue("trainer") : null,
        MicrochipNumber: camel ? camel?.MicrochipNumber : "",
        CategoryId: camel ? camel?.CategoryId : null,
        CamelAgeId: camel ? camel?.CamelAgeId : null,
        Gender: camel ? camel?.Gender : null,
        CamelStatus: camel ? camel?.CamelStatus : null,
        RegistrationDate: camel ? moment(camel?.RegistrationDate) : null,
        IsActive: camel ? camel?.IsActive : true,
        IsTrainerBanned: camel ? camel?.IsTrainerBanned : true,
        IsOwnerBanned: camel ? camel?.IsOwnerBanned : true,
        IsCamelBanned: camel ? camel?.IsCamelBanned : true,
      }}
      enableReinitialize={camel}
      validationSchema={searchCamelSchema}
      onSubmit={(data, { setErrors, setSubmitting }) => {
        console.log("data", data);
        const payload = {
          ...data,
          RegistrationDate: moment(data?.RegistrationDate).format("DD/MM/YYYY"),
          ParticipantNumber: _.split(data?.ParticipantNumber, "-")[1] || "",
        };
        console.log("payload", payload);
      }}
    >
      {({ isSubmitting, errors, submitForm, values, setFieldValue }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="CamelNameE"
                label={t("form:search_camel_label_CamelNameE")}
                placeholder={t("form:search_camel_placeholder_CamelNameE")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="CamelNameA"
                label={t("form:search_camel_label_CamelNameA")}
                placeholder={t("form:search_camel_placeholder_CamelNameA")}
                children={undefined}
                // leftAlign
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                isSearchable
                name="ParticipantNumber"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                onSearchClick={handleParticipantSearchClick}
                loading={participantListStatus === "loading"}
                label={t("form:search_camel_label_ParticipantNumber")}
                placeholder={t(
                  "form:search_camel_placeholder_ParticipantNumber"
                )}
              >
                {participantsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`participant-list-item-${
                      item?.ParticipantId + "-" + index
                    }`}
                    value={
                      item?.CountryOfRegistrationCode +
                      "-" +
                      item?.ParticipantNumber
                    }
                  >
                    {item?.CountryOfRegistrationCode +
                      " - " +
                      item?.ParticipantNumber +
                      " - " +
                      item?.ParticipantName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                isSearchable
                name="TrainerNumber"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                onSearchClick={handleParticipantSearchClick}
                loading={participantListStatus === "loading"}
                label={t("form:search_camel_label_TrainerNumber")}
                placeholder={t("form:search_camel_placeholder_TrainerNumber")}
              >
                {participantsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`participant-list-item-${
                      item?.ParticipantId + "-" + index
                    }`}
                    value={
                      item?.CountryOfRegistrationCode +
                      "-" +
                      item?.ParticipantNumber
                    }
                  >
                    {item?.CountryOfRegistrationCode +
                      " - " +
                      item?.ParticipantNumber +
                      " - " +
                      item?.ParticipantName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
              <FormField
                component={Inputs.Input}
                name="MicrochipNumber"
                label={t("form:search_camel_label_MicrochipNumber")}
                placeholder={t("form:search_camel_placeholder_MicrochipNumber")}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="CategoryId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelCategoryListStatus === "loading"}
                label={t("form:search_camel_label_CategoryId")}
                placeholder={t("form:search_camel_placeholder_CategoryId")}
              >
                {camelCategoryList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-category-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {item?.name}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="CamelAgeId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelAgeListStatus === "loading"}
                label={t("form:search_camel_label_CamelAgeId")}
                placeholder={t("form:search_camel_placeholder_CamelAgeId")}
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
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="Gender"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelGenderListStatus === "loading"}
                label={t("form:search_camel_label_Gender")}
                placeholder={t("form:search_camel_placeholder_Gender")}
              >
                {camelGenderList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-gender-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {item?.name}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                format="DD/MM/YYYY"
                name="RegistrationDate"
                component={Inputs.Datepicker}
                label={t("form:search_camel_label_RegistrationDate")}
                placeholder={t(
                  "form:search_camel_placeholder_RegistrationDate"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
              <FormField
                showSearch
                name="CamelStatus"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelStatusListStatus === "loading"}
                label={t("form:search_camel_label_CamelStatus")}
                placeholder={t("form:search_camel_placeholder_CamelStatus")}
              >
                {camelStatusList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-gender-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {item?.name}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
              <SwitchWrapper>
                <Label>{t("form:search_camel_label_Status")}</Label>
                <Switch
                  checkedChildren={t("form:switch_checked_active")}
                  unCheckedChildren={t("form:switch_unchecked_inactive")}
                  defaultChecked={values?.IsActive}
                  checked={values?.IsActive}
                  onChange={() => setFieldValue("IsActive", !values?.IsActive)}
                />
              </SwitchWrapper>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
              <SwitchWrapper>
                <Label>{t("form:search_camel_label_CamelBanned")}</Label>
                <Switch
                  checkedChildren={t("form:switch_checked_yes")}
                  unCheckedChildren={t("form:switch_unchecked_no")}
                  defaultChecked={values?.IsCamelBanned}
                  checked={values?.IsCamelBanned}
                  onChange={() =>
                    setFieldValue("IsCamelBanned", !values?.IsCamelBanned)
                  }
                />
              </SwitchWrapper>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
              <SwitchWrapper>
                <Label>{t("form:search_camel_label_OwnerBanned")}</Label>
                <Switch
                  checkedChildren={t("form:switch_checked_yes")}
                  unCheckedChildren={t("form:switch_unchecked_no")}
                  defaultChecked={values?.IsOwnerBanned}
                  checked={values?.IsOwnerBanned}
                  onChange={() =>
                    setFieldValue("IsOwnerBanned", !values?.IsOwnerBanned)
                  }
                />
              </SwitchWrapper>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
              <SwitchWrapper>
                <Label>{t("form:search_camel_label_TrainerBanned")}</Label>
                <Switch
                  checkedChildren={t("form:switch_checked_yes")}
                  unCheckedChildren={t("form:switch_unchecked_no")}
                  defaultChecked={values?.IsTrainerBanned}
                  checked={values?.IsTrainerBanned}
                  onChange={() =>
                    setFieldValue("IsTrainerBanned", !values?.IsTrainerBanned)
                  }
                />
              </SwitchWrapper>
            </Col>
          </Row>
          <Divider />
          <Row justify="end">
            <Col>
              <Space>
                <Buttons.Button
                  filled={false}
                  onClick={() => dispatch(formModalToggler())}
                >
                  {t("common:button_text_cancel")}
                </Buttons.Button>
                <Buttons.Button onClick={submitForm}>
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

export default SearchCamelForm;
