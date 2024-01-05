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
import { getFineList, setFilters } from "../../../store/slices/fineSlice";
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

  const [searchText, setSearchText] = useState<string | null>(null);

  const {
    participantsList,
    participantListStatus,
    fineTeamsList,
    fineTeamsListStatus,
  } = useSelector((state: any) => state.common);
  const { filters } = useSelector((state: any) => state.fine);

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

  return (
    <Formik
      initialValues={{
        participantId:
          !_.isEmpty(filters) && filters?.participantId
            ? filters?.participantId
            : null,
        periodFrom:
          !_.isEmpty(filters) && filters?.periodFrom
            ? dayjs(filters?.periodFrom)
            : null,
        periodTo:
          !_.isEmpty(filters) && filters?.periodTo
            ? dayjs(filters?.periodTo)
            : null,
        teamId: !_.isEmpty(filters) && filters?.teamId ? filters?.teamId : 3,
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
        dispatch(setFilters(payload));
        dispatch(
          getFineList({ ...payload, beginIndex: 0, endIndex: 9 }) as any
        );
        localStorage.setItem("lab_fine_filter", JSON.stringify(payload));
      }}
    >
      {({ submitForm, resetForm, setFieldValue, values }) => (
        <Form layout="vertical" autoComplete="off">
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
              <FormField
                showSearch
                isSearchable
                allowClear
                name="participantId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                onSearchClick={handleParticipantSearchClick}
                loading={participantListStatus === "loading"}
                label={t("form:registration_summary_filter_label_participant")}
                placeholder={t(
                  "form:registration_summary_filter_placeholder_participant"
                )}
              >
                {participantsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`participant-list-item-${
                      item?.ParticipantId + "-" + index
                    }`}
                    value={item?.ParticipantId}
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
          </Row>
          <Row justify="end">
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
                <Buttons.Button onClick={submitForm}>
                  {t("common:button_text_search")}
                </Buttons.Button>
              </Space>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default FilterForm;
