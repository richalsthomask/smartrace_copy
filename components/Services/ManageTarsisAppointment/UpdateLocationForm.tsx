import { useRouter } from "next/router";
import React, { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  formModalThreeToggler,
  getParticipantSearchList,
} from "../../../store/slices/commonSlice";
import { ENDINDEX, ITEMS_PER_PAGE } from "../../../lib/constants";
import { Formik } from "formik";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import _ from "lodash";
import Buttons from "../../Buttons";
import { UpdateLocationFormTarsisLocationButtonContainer } from "../style";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import Table from "../../../components/CustomTable";
import { tarsisLocationColumns } from "../../../lib/columns";
import {
  getParticipantTarsisLocations,
  getTarsisLocationsByParticipant,
  updateParticipantTarsisLocaton,
} from "../../../store/slices/tarsisAppointmentSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function UpdateLocationForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState<string | null>(null);
  const [selectedTarsisLocations, setSelectedTarsisLocations] = useState<any>(
    []
  );
  const [columns, setColumns] = useState(
    tarsisLocationColumns(t, router?.locale)
  );

  const { participantsList, participantListStatus } = useSelector(
    (state: any) => state.common
  );

  const {
    tarsisLocationList,
    tarsisLocationListFetchingStatus,
    TotalRecords,
    participantTarsisLocations,
    participantTarsisLocationsFetchingStatus,
    tarsisLocationsByParticipantFetchingStatus,
    tarsisLocationsByParticipant,
  } = useSelector((state: any) => state.tarsisAppointment);

  useEffect(() => {
    if (
      tarsisLocationsByParticipant &&
      tarsisLocationsByParticipantFetchingStatus === "succeeded"
    ) {
      const ids = _.split(tarsisLocationsByParticipant, ";");
      const integerArray = ids.map((element) => parseInt(element));
      setSelectedTarsisLocations(integerArray);
    } else {
      setSelectedTarsisLocations([]);
    }
  }, [
    tarsisLocationsByParticipantFetchingStatus,
    tarsisLocationsByParticipant,
  ]);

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

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  const fetchData = () => {
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = currentPage * ITEMS_PER_PAGE - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getParticipantTarsisLocations({
        beginIndex: beginIndex,
        endIndex: endIndex,
      }) as any
    );
  };

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: ITEMS_PER_PAGE,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: false,
  };

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(
      updateParticipantTarsisLocaton(data) as any
    );
    setSubmitting(false);
    if (updateParticipantTarsisLocaton.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:tarsis_update_location_updated_successfully"),
          type: "success",
        })
      );
      dispatch(formModalThreeToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Fragment>
      <Formik
        initialValues={{
          participantId: null,
        }}
        onSubmit={(data, { setSubmitting }) => {
          setSubmitting(false);
          dispatch(
            getTarsisLocationsByParticipant({
              participantId: data?.participantId,
            }) as any
          );
        }}
      >
        {({
          submitForm,
          resetForm,
          setFieldValue,
          values,
          isSubmitting,
          setErrors,
          setSubmitting,
        }) => (
          <Form layout="vertical">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  showSearch
                  isSearchable
                  onSelect={submitForm}
                  name="participantId"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  onSearch={handleParticipantSearch}
                  onPopupScroll={handleParticipantPopupScroll}
                  onSearchClick={handleParticipantSearchClick}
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
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <p style={{ marginBottom: "10px" }}>
                  {t("form:tarsis_schedule_label_Locations")}
                </p>
                <UpdateLocationFormTarsisLocationButtonContainer>
                  {_.map(tarsisLocationList, (age, index) => (
                    <Buttons.Button
                      key={`schedule-form-camel-age-list-item-${age?.id}-${index}`}
                      filled={_.includes(selectedTarsisLocations, age?.id)}
                      onClick={() => {
                        setSubmitting;
                        console.log(
                          "selectedTarsisLocations",
                          selectedTarsisLocations
                        );
                        if (_.includes(selectedTarsisLocations, age?.id)) {
                          console.log(
                            "selectedTarsisLocations 2",
                            selectedTarsisLocations
                          );
                          const temp = [...selectedTarsisLocations];
                          _.remove(temp, (item: any) => item == age?.id);
                          setSelectedTarsisLocations(temp);
                        } else {
                          console.log(
                            "selectedTarsisLocations 3  ",
                            selectedTarsisLocations
                          );
                          setSelectedTarsisLocations([
                            ...selectedTarsisLocations,
                            age?.id,
                          ]);
                        }
                      }}
                    >
                      {age?.name}
                    </Buttons.Button>
                  ))}
                </UpdateLocationFormTarsisLocationButtonContainer>
              </Col>
            </Row>
            <Row justify="end">
              <Col>
                <Space>
                  <Buttons.Button
                    filled={false}
                    onClick={() => {
                      dispatch(formModalThreeToggler(false));
                    }}
                  >
                    {t("common:button_text_cancel")}
                  </Buttons.Button>
                  <Buttons.Button
                    onClick={() => {
                      setSubmitting(true);
                      saveData(
                        {
                          ParticipantId: values?.participantId,
                          AllowedLocations: _.join(
                            selectedTarsisLocations,
                            ";"
                          ),
                        },
                        setErrors,
                        resetForm,
                        setSubmitting
                      );
                    }}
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
      <Divider />
      {participantTarsisLocationsFetchingStatus === "loading" ? (
        <TableLoader />
      ) : participantTarsisLocations?.length < 1 ? (
        <NotFound description={t("common:no_participant_tarsis_locations")} />
      ) : (
        <Table
          columns={columns}
          scroll={{ x: 1000 }}
          pagination={paginationConfig}
          rowKey={(row: any) => row.ParticipantId}
          dataSource={participantTarsisLocations}
        />
      )}
    </Fragment>
  );
}

export default UpdateLocationForm;
