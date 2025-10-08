import { Formik } from "formik";
import { Checkbox, Col, Form, Row, Select as SelectOption } from "antd";
import React, { useCallback, useState } from "react";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  getParticipantSearchList,
  resetParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX } from "../../../lib/constants";
import { StyledCheckbox } from "../../Camel/AgeCheck/style";
import _, { debounce } from "lodash";
import {
  getCamelListForRegistration,
  resetCamelListForRegistration,
} from "../../../store/slices/raceRegistrationSlice";

function ParticipantSelector({
  setSelectedParticipantId,
  setIsTrainer,
  selectedRoundId,
  isTrainer,
}: {
  setSelectedParticipantId: any;
  setIsTrainer: any;
  selectedRoundId: any;
  isTrainer: any;
}) {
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

  return (
    <Formik
      initialValues={{
        ParticipantId: null,
        IsTrainer: false,
      }}
      onSubmit={(data) => {
        setSelectedParticipantId(data?.ParticipantId);
        if (selectedRoundId !== "" && !_.isNull(selectedRoundId)) {
          dispatch(
            getCamelListForRegistration({
              participantId: data?.ParticipantId || "",
              roundId: selectedRoundId,
              asTrainer: isTrainer ? "True" : "False",
            }) as any
          );
        }
      }}
    >
      {({ submitForm, resetForm, setFieldValue, values }) => (
        <Form layout="vertical">
          <Row gutter={[16, 8]}>
            <Col xs={24} sm={24} md={12} lg={12} xl={8} xxl={6}>
              <FormField
                showSearch
                isSearchable
                allowClear
                onSelect={submitForm}
                name="ParticipantId"
                validateStatus={false}
                submitButton={undefined}
                component={Inputs.Select}
                optionFilterProp="children"
                onSearch={handleParticipantSearch}
                onPopupScroll={handleParticipantPopupScroll}
                // onSearchClick={handleParticipantSearchClick}
                loading={participantListStatus === "loading"}
                onClear={() => {
                  setSelectedParticipantId(null);
                  dispatch(resetCamelListForRegistration());
                  dispatch(resetParticipantSearchList({}));
                }}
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
              md={6}
              lg={6}
              xl={4}
              xxl={4}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                marginTop: "10px",
              }}
            >
              <StyledCheckbox
                style={{
                  marginTop: "10px",
                }}
              >
                <Checkbox
                  checked={values?.IsTrainer}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFieldValue("IsTrainer", true);
                      setIsTrainer(true);
                    } else {
                      setFieldValue("IsTrainer", false);
                      setIsTrainer(false);
                    }
                  }}
                >
                  {t("common:new_race_registration_is_trainer_label_IsTrainer")}
                </Checkbox>
              </StyledCheckbox>
            </Col>
            <Col
              xs={24}
              sm={24}
              md={6}
              lg={6}
              xl={12}
              xxl={12}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                marginTop: "10px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <p>{t("common:new_race_registration_label_reg_country")} </p>
                <p style={{ marginLeft: "5px" }}>
                  {
                    _.find(
                      participantsList,
                      (participant) =>
                        participant?.ParticipantId == values?.ParticipantId
                    )?.CountryOfRegistration
                  }
                </p>
              </div>
            </Col>
          </Row>
        </Form>
      )}
    </Formik>
  );
}

export default ParticipantSelector;
