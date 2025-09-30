import { useRouter } from "next/router";
import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  getCamelSearchList,
  getFineTeams,
  getParticipantSearchList,
  resetCamelSearchList,
  resetParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { Formik } from "formik";
import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { getFineList, setCamelFilters } from "../../../store/slices/fineSlice";
import Buttons from "../../Buttons";
import dayjs from "dayjs";
import _, { debounce } from "lodash";

function FilterForm() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  useEffect(() => {
    dispatch(getFineTeams({}) as any);
  }, [dispatch]);

  const { camelFilters } = useSelector((state: any) => state.fine);
  const {
    fineTeamsList,
    fineTeamsListStatus,
    participantsList,
    participantListStatus,
    camelsList,
    camelListStatus,
  } = useSelector((state: any) => state.common);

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
    debouncedParticipantSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedParticipantSearch = useCallback(
    debounce((value) => {
      dispatch(
        getParticipantSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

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

  const handleCamelPopupScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getCamelSearchList({
          searchText: searchText,
          beginIndex: camelsList?.length, // Update with appropriate values
          endIndex: camelsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleCamelSearch = async (value: string) => {
    debouncedCamelSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedCamelSearch = useCallback(
    debounce((value) => {
      dispatch(
        getCamelSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleCamelSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getCamelSearchList({
        searchText: "",
        beginIndex: 0,
        endIndex: ENDINDEX,
      }) as any // Add type assertion if needed
    );
  };

  return (
    <Formik
      initialValues={{
        // referenceNumber: "",
        // microchipNumber:
        //   !_.isEmpty(camelFilters) && camelFilters?.microchipNumber
        //     ? camelFilters?.microchipNumber
        //     : null,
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
          // microchipNumber: data?.microchipNumber || "",
          // referenceNumber: data?.referenceNumber || "",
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
          getFineList({ ...payload, beginIndex: "", endIndex: "" }) as any
        );
        sessionStorage.setItem("camel_fine_filter", JSON.stringify(payload));
      }}
    >
      {({ submitForm, resetForm, setFieldValue, values }) => (
        <Form layout="vertical" autoComplete="off">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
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
            <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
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
            <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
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
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
              <FormField
                showSearch
                isSearchable
                allowClear
                onSelect={submitForm}
                name="participantId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                // onSearchClick={handleParticipantSearchClick}
                onClear={() => dispatch(resetParticipantSearchList({}))}
                loading={participantListStatus === "loading"}
                label={t(
                  "common:select_participant_and_camel_label_participant"
                )}
                placeholder={t(
                  "common:select_participant_and_camel_placeholder_participant"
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
            {/* <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
              <FormField
                showSearch
                isSearchable
                allowClear
                onSelect={submitForm}
                name="microchipNumber"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleCamelSearch}
                onPopupScroll={handleCamelPopupScroll}
                // onSearchClick={handleCamelSearchClick}
                onClear={() => dispatch(resetCamelSearchList({}))}
                loading={camelListStatus === "loading"}
                label={t("common:select_participant_and_camel_label_camel")}
                placeholder={t(
                  "common:select_participant_and_camel_placeholder_camel"
                )}
              >
                {camelsList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-list-item-${
                      item?.CamelId + "-" + item?.MicrochipNumber + "-" + index
                    }`}
                    value={item?.MicrochipNumber}
                  >
                    {item?.MicrochipNumber + " - " + item?.CamelName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
              <FormField
                component={Inputs.Input}
                name="referenceNumber"
                label={t(
                  "common:select_participant_and_camel_label_referenceNumber"
                )}
                placeholder={t(
                  "common:select_participant_and_camel_placeholder_referenceNumber"
                )}
                children={undefined}
                submitButton={undefined}
              />
            </Col> */}
            <Col
              xs={24}
              sm={24}
              md={12}
              lg={8}
              xl={4}
              xxl={4}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                marginTop: "5px",
              }}
            >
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
