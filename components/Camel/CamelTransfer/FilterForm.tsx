import { Formik } from "formik";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  getCamelTransferType,
  getParticipantSearchList,
  getTrainerSearchList,
  resetParticipantSearchList,
  resetTrainerSearchList,
} from "../../../store/slices/commonSlice";
import dayjs from "dayjs";
import {
  getCamelTransferHistory,
  setFilters,
} from "../../../store/slices/camelTransferSlice";
import { Col, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import { ENDINDEX } from "../../../lib/constants";
import { debounce } from "lodash";

function FilterForm() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  useEffect(() => {
    dispatch(getCamelTransferType({}) as any);
  }, [dispatch]);

  const {
    camelTransferTypeList,
    camelTransferTypeListStatus,
    participantsList,
    participantListStatus,
    trainersList,
    trainerListStatus,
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

  const handleTrainerPopupScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isEndOfList =
      target.scrollTop + target.offsetHeight === target.scrollHeight;

    if (isEndOfList) {
      await dispatch(
        getTrainerSearchList({
          searchText: searchText || "",
          beginIndex: participantsList?.length, // Update with appropriate values
          endIndex: participantsList?.length + ENDINDEX, // Update with appropriate values
        }) as any
      );
    }
  };

  const handleTrainerSearch = async (value: string) => {
    debouncedTrainerSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  const debouncedTrainerSearch = useCallback(
    debounce((value) => {
      dispatch(
        getTrainerSearchList({
          searchText: value,
          beginIndex: 0, // Update with appropriate values
          endIndex: ENDINDEX, // Update with appropriate values
          isSearch: true,
        }) as any
      );
    }, 500), // .5 second debounce
    []
  );

  const handleTrainerSearchClick = async () => {
    setSearchText("");
    await dispatch(
      getTrainerSearchList({
        searchText: "",
        beginIndex: 0,
        endIndex: ENDINDEX,
      }) as any // Add type assertion if needed
    );
  };

  return (
    <Formik
      initialValues={{
        periodFrom: dayjs().subtract(1, "months"),
        periodTo: dayjs(),
        transferType: null,
        microchipNumber: "",
        // fromOwnerId: null,
        // toOwnerId: null,
      }}
      onSubmit={(data) => {
        const payload = {
          transferType: data?.transferType || "",
          microchipNumber: data?.microchipNumber || "",
          // fromOwnerId: data?.fromOwnerId || "",
          // toOwnerId: data?.toOwnerId || "",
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
            beginIndex: "",
            endIndex: "",
          }) as any
        );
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
                    {locale === "ar" ? item?.arabicName : item?.englishName}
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
                name="fromOwnerId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                // onSearchClick={handleParticipantSearchClick}
                onClear={() => dispatch(resetParticipantSearchList({}))}
                loading={participantListStatus === "loading"}
                label={t("common:camel_transfer_label_participant")}
                placeholder={t("common:camel_transfer_placeholder_participant")}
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
            <Col xs={24} sm={24} md={12} lg={8} xl={4} xxl={4}>
              <FormField
                showSearch
                isSearchable
                allowClear
                onSelect={submitForm}
                name="toOwnerId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleTrainerSearch}
                onPopupScroll={handleTrainerPopupScroll}
                // onSearchClick={handleTrainerSearchClick}
                onClear={() => dispatch(resetTrainerSearchList({}))}
                loading={trainerListStatus === "loading"}
                label={t("common:camel_transfer_label_trainer")}
                placeholder={t("common:camel_transfer_placeholder_trainer")}
              >
                {trainersList?.map((item: any, index: any) => (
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
