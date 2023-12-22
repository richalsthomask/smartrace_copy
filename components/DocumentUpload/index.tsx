import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../components/CustomModal";
import { useDispatch, useSelector } from "react-redux";
import { documentUploadFormToggler } from "../../store/slices/commonSlice";
import { Formik } from "formik";
import { Col, Divider, Form, Row, Select as SelectOption, Space } from "antd";
import FormField from "../FormField";
import Inputs from "../Inputs";
import * as Yup from "yup";
import {
  createUpdateDocument,
  getDocumentType,
} from "../../store/slices/documentSlice";
import { createNotification } from "../../store/slices/toastNotificationSlice";
import Buttons from "../Buttons";
import { ButtonContainer, UploadContainer, UploadSection } from "./style";
import Icons from "../Icons";

function DocumentUpload() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [file, setFile] = useState<string>();
  const [imagePreview, setImagePreview] = useState<any>("");
  const [base64, setBase64] = useState<string>();
  const [name, setName] = useState<string>();
  const [size, setSize] = useState<string>();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    dispatch(getDocumentType({}) as any);
  }, [dispatch]);

  const { documentUploadFormVisible } = useSelector(
    (state: any) => state.common
  );
  const { documentTypeList, documentTypeListStatus } = useSelector(
    (state: any) => state.document
  );

  const finePaymentSchema = Yup.object().shape({
    PaidDate: Yup.string()
      .required(() => t("validation:fine_payment_PaidDate_required"))
      .nullable(),
  });

  const photoUpload = (e: any) => {
    e.preventDefault();
    const reader = new FileReader();
    const file = e.target.files[0];
    console.log("reader", reader);
    console.log("file", file);
    if (reader !== undefined && file !== undefined) {
      reader.onloadend = () => {
        setFile(file);
        setSize(file.size);
        setName(file.name);
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const remove = () => {
    setFile("");
    setImagePreview("");
    setBase64("");
    setName("");
    setSize("");
  };

  const saveData = async (
    data: any,
    setErrors: (arg0: any) => void,
    resetForm: () => void,
    setSubmitting: (arg0: boolean) => void
  ) => {
    const resultAction = await dispatch(createUpdateDocument(data) as any);
    setSubmitting(false);
    if (createUpdateDocument.fulfilled.match(resultAction)) {
      resetForm();
      dispatch(
        createNotification({
          message: t("common:fine_detail_fine_payment_create_success"),
          type: "success",
        })
      );
      dispatch(documentUploadFormToggler(false));
    } else {
      setErrors(resultAction?.payload);
    }
  };

  return (
    <Modal
      title={t("common:document_upload_modal_title")}
      footer={false}
      open={documentUploadFormVisible}
      onCancel={() => {
        dispatch(documentUploadFormToggler(false));
      }}
      width={600}
      destroyOnClose
      maskClosable={false}
    >
      <Formik
        initialValues={{
          DocumentName: "",
          DocType: null,
          DocSource: "",
        }}
        validationSchema={finePaymentSchema}
        onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
          const payload = {};
          saveData(payload, setErrors, resetForm, setSubmitting);
        }}
      >
        {({ submitForm, isSubmitting }) => (
          <Form layout="vertical" autoComplete="off">
            <Row gutter={[16, 8]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  showSearch
                  name="DocType"
                  validateStatus={false}
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  allowClear
                  loading={documentTypeListStatus === "loading"}
                  label={t("form:document_upload_label_DocType")}
                  placeholder={t("form:document_upload_placeholder_DocType")}
                >
                  {documentTypeList?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`fine-payment-type-list-item-${
                        item?.id + "-" + item?.name + index
                      }`}
                      value={item?.id}
                    >
                      {item?.name}
                    </SelectOption.Option>
                  ))}
                </FormField>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  component={Inputs.Input}
                  name="DocumentName"
                  label={t("form:document_upload_label_DocumentName")}
                  placeholder={t(
                    "form:document_upload_placeholder_DocumentName"
                  )}
                  children={undefined}
                  submitButton={undefined}
                />
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <UploadSection width={imagePreview === "" ? 120 : 145}>
                  <p>{t("form:document_upload_label_UploadFile")}</p>
                  <UploadContainer
                    top={imagePreview === "" ? 0 : 0}
                    width={imagePreview === "" ? 120 : 145}
                    height={imagePreview === "" ? 120 : 145}
                  >
                    {imagePreview === "" ? (
                      <Icons.Upload />
                    ) : (
                      <img src={imagePreview} alt="Icone adicionar" />
                    )}
                    <input
                      type="file"
                      name="avatar"
                      id="file"
                      accept=".jpef, .png, .jpg, .pdf"
                      onChange={photoUpload}
                      src={imagePreview}
                    />
                  </UploadContainer>
                  {imagePreview === "" ? null : (
                    <ButtonContainer>
                      <Buttons.Ghost onClick={() => remove()}>
                        <Icons.Trash />
                      </Buttons.Ghost>
                    </ButtonContainer>
                  )}
                </UploadSection>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <FormField
                  component={Inputs.TextArea}
                  name="Description"
                  label={t("form:document_upload_label_Description")}
                  placeholder={t(
                    "form:document_upload_placeholder_Description"
                  )}
                  children={undefined}
                  submitButton={undefined}
                />
              </Col>
            </Row>
            <Divider />
            <Row justify="end">
              <Col>
                <Space>
                  <Buttons.Button
                    filled={false}
                    onClick={() => {
                      dispatch(documentUploadFormToggler(false));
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
    </Modal>
  );
}

export default DocumentUpload;
