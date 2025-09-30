import { Col, Form, Row, Select as SelectOption } from "antd";
import { Formik } from "formik";
import React, { useCallback, useEffect, useState } from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  getParticipantSearchList,
  resetParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import Buttons from "../../Buttons";
import {
  getParticipantList,
  setFilters,
} from "../../../store/slices/participantSlice";
import { debounce } from "lodash";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function FilterForm() {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [searchText, setSearchText] = useState<string | null>(null);

  const { participantsList, participantListStatus } = useSelector(
    (state: any) => state.common
  );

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

  const handleParticipantSearch = async (value: string = "") => {
    debouncedParticipantSearch(value);
    setSearchText(value);
    // Call your API with the search text
  };

  useEffect(() => {
    debouncedParticipantSearch("");
  }, []);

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

  return (
    <Formik
      initialValues={{
        participantId: null,
      }}
      onSubmit={(data) => {
        if (!data?.participantId) {
          dispatch(
            createNotification({
              message: t("participant_required"),
              type: "error",
            })
          );
          return;
        }
        const payload = {
          participantId: data?.participantId || "",
        };
        dispatch(setFilters(payload));
        dispatch(
          getParticipantList({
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
            <Col xs={24} sm={24} md={24} lg={24} xl={4} xxl={4}>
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
                onClear={() => {
                  dispatch(resetParticipantSearchList({}));
                  debouncedParticipantSearch("");
                }}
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
