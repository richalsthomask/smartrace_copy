import React, { useCallback, useState } from "react";
import * as Yup from "yup";
import moment from "moment";
import { Formik } from "formik";
import Inputs from "../../Inputs";
import Buttons from "../../Buttons";
import FormField from "../../FormField";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { Col, Form, Row, Select as SelectOption, message } from "antd";
import {
  getTrophyQualifiedCamelList,
  setFilters,
} from "../../../store/slices/trophyQualificationSlice";
import dayjs from "dayjs";
import { getCamelSearchList } from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { debounce } from "lodash";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function FilterForm() {
  const { locale } = useRouter();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  const { camelAgeList, camelAgeListStatus, camelsList, camelListStatus } =
    useSelector((state: any) => state.common);

  const trophyQualificationFilterSchema = Yup.object().shape({
    raceDateFrom: Yup.string().nullable(),
    raceDateTo: Yup.string()
      .nullable()
      .test(
        "is-after-raceDateFrom",
        () =>
          t(
            "validation:qualification_update_status_raceDateTo_after_raceDateFrom"
          ),
        function (value) {
          const { raceDateFrom } = this.parent;
          if (raceDateFrom) {
            return moment(value).isAfter(moment(raceDateFrom));
          }
          return true;
        }
      ),
  });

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
        raceDateFrom: null,
        raceDateTo: null,
        ageId: null,
        microchipNumber: null,
      }}
      validationSchema={trophyQualificationFilterSchema}
      onSubmit={(data, { setErrors, setSubmitting, resetForm }) => {
        // Check if all fields are empty
        if (
          !data.raceDateFrom &&
          !data.raceDateTo &&
          !data.ageId &&
          !data.microchipNumber
        ) {
          dispatch(
            createNotification({
              message: t("common:validation_at_least_one_input_required"),
              type: "error",
            })
          );
          return;
        }
        const payload = {
          raceDateFrom: data?.raceDateFrom
            ? dayjs(data?.raceDateFrom).format("YYYY-MM-DD")
            : "",
          raceDateTo: data?.raceDateTo
            ? dayjs(data?.raceDateTo).format("YYYY-MM-DD")
            : "",
          microchipNumber: data?.microchipNumber || "",
          ageId: data?.ageId ? data?.ageId : "",
          beginIndex: "",
          endIndex: "",
        };
        dispatch(
          setFilters({
            raceDateFrom: data?.raceDateFrom
              ? dayjs(data?.raceDateFrom).format("YYYY-MM-DD")
              : "",
            raceDateTo: data?.raceDateTo
              ? dayjs(data?.raceDateTo).format("YYYY-MM-DD")
              : "",
            microchipNumber: data?.microchipNumber || "",
            ageId: data?.ageId ? data?.ageId : "",
          })
        );
        dispatch(getTrophyQualifiedCamelList(payload) as any);
      }}
    >
      {({ isSubmitting, errors, submitForm, values, setFieldValue }) => (
        <Form autoComplete="off" layout="vertical">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={24} lg={12} xl={4} xxl={4}>
              <FormField
                format="DD/MM/YYYY"
                name="raceDateFrom"
                component={Inputs.Datepicker}
                label={t("form:trophy_qualification__label_raceDateFrom")}
                placeholder={t(
                  "form:trophy_qualification__placeholder_raceDateFrom"
                )}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={12} xl={4} xxl={4}>
              <FormField
                format="DD/MM/YYYY"
                name="raceDateTo"
                component={Inputs.Datepicker}
                label={t("form:trophy_qualification__label_raceDateTo")}
                placeholder={t(
                  "form:trophy_qualification__placeholder_raceDateTo"
                )}
                children={undefined}
                submitButton={undefined}
                validateStatus={false}
              />
            </Col>
            <Col xs={24} sm={24} md={24} lg={10} xl={4} xxl={4}>
              <FormField
                showSearch
                name="ageId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                loading={camelAgeListStatus === "loading"}
                label={t("form:trophy_qualification_label_ageId")}
                placeholder={t("form:trophy_qualification_placeholder_ageId")}
              >
                {camelAgeList?.map((item: any, index: any) => (
                  <SelectOption.Option
                    key={`camel-age-list-item-${
                      item?.id + "-" + item?.name + index
                    }`}
                    value={item?.id}
                  >
                    {locale === "ar" ? item?.arabicName : item?.englishName}
                  </SelectOption.Option>
                ))}
              </FormField>
            </Col>
            <Col xs={24} sm={24} md={24} lg={10} xl={4} xxl={4}>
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
            <Col
              xs={24}
              sm={24}
              md={24}
              lg={4}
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
        </Form>
      )}
    </Formik>
  );
}

export default FilterForm;
