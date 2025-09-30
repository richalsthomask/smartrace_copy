import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import { Formik } from "formik";
import { useRouter } from "next/router";
import React, { Fragment, useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import FormField from "../../FormField";
import Inputs from "../../Inputs";
import { ENDINDEX } from "../../../lib/constants";
import {
  formModalFourToggler,
  getCamelSearchList,
} from "../../../store/slices/commonSlice";
import Buttons from "../../Buttons";
import Table from "../../../components/CustomTable";
import { proofingCamelsColumns } from "../../../lib/columns";
import { TableLoader } from "../../Loaders";
import NotFound from "../../NotFound";
import { debounce } from "lodash";

function ProofingCamelsList() {
  const { locale } = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState<string | null>(null);

  const { camelsList, camelListStatus } = useSelector(
    (state: any) => state.common
  );
  const { proofingCamels, proofingCamelsFetchingStatus } = useSelector(
    (state: any) => state.proofinRequest
  );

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
    <Fragment>
      <Formik
        initialValues={{
          camelId: null,
        }}
        onSubmit={(data, { setSubmitting }) => {
          setSubmitting(false);
        }}
      >
        {({ submitForm, resetForm, setFieldValue, values, isSubmitting }) => (
          <Form>
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  showSearch
                  isSearchable
                  onSelect={submitForm}
                  name="camelId"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  onSearch={handleCamelSearch}
                  onPopupScroll={handleCamelPopupScroll}
                  onSearchClick={handleCamelSearchClick}
                  loading={camelListStatus === "loading"}
                  label={t("common:select_participant_and_camel_label_camel")}
                  placeholder={t(
                    "common:select_participant_and_camel_placeholder_camel"
                  )}
                >
                  {camelsList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`camel-list-item-${
                        item?.CamelId +
                        "-" +
                        item?.MicrochipNumber +
                        "-" +
                        index
                      }`}
                      value={item?.CamelId}
                    >
                      {item?.MicrochipNumber + " - " + item?.CamelName}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
            </Row>
            <Row justify="end">
              <Col>
                <Space>
                  <Buttons.Button
                    filled={false}
                    onClick={() => {
                      dispatch(formModalFourToggler(false));
                    }}
                  >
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
      <Divider />
      {proofingCamelsFetchingStatus === "loading" ? (
        <TableLoader />
      ) : proofingCamels?.length < 1 ? (
        <NotFound description={t("common:no_proofing_camels_found")} />
      ) : (
        <Table
          columns={proofingCamelsColumns(t, locale)}
          dataSource={proofingCamels}
          scroll={{ x: 500 }}
          // currentPage={currentPage}
          // onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={false}
        />
      )}
    </Fragment>
  );
}

export default ProofingCamelsList;
