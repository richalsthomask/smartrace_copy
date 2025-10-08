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
import {
  ButtonContainer,
  PreviewWrap,
  UploadContainer,
  UploadSection,
} from "./style";
import Icons from "../Icons";
import _ from "lodash";
import { useRouter } from "next/router";

function DocumentUpload({
  keyValue,
  docSource,
}: {
  keyValue: any;
  docSource: string;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { locale } = useRouter();

  const [file, setFile] = useState<any>();
  const [imagePreview, setImagePreview] = useState<any>("");
  const [base64, setBase64] = useState<string>();
  const [name, setName] = useState<string>();
  const [size, setSize] = useState<string>();

  const { documentUploadFormVisible } = useSelector(
    (state: any) => state.common
  );
  const { documentTypeList, documentTypeListStatus } = useSelector(
    (state: any) => state.document
  );

  useEffect(() => {
    if (documentUploadFormVisible) dispatch(getDocumentType({}) as any);
  }, [dispatch, documentUploadFormVisible]);

  const finePaymentSchema = Yup.object().shape({
    DocumentName: Yup.string()
      .required(() => t("validation:document_upload_DocumentName_required"))
      .nullable(),
    DocType: Yup.string().required(() =>
      t("validation:document_upload_DocType_required")
    ),
  });

  const photoUpload = (e: any) => {
    e.preventDefault();
    const reader = new FileReader();
    const file = e.target.files[0];
    if (reader !== undefined && file !== undefined) {
      reader.onloadend = () => {
        setFile(file);
        setName(file.name);
        setSize(file.size);

        if (file) {
          const reader = new FileReader();
          reader.onload = _handleReaderLoaded;
          reader.readAsBinaryString(file);
        }
        // Check file type and handle accordingly
        if (file.type.startsWith("image")) {
          // Handle image file
          setImagePreview(reader.result);
          // setBase64("");
        } else if (file.type === "application/pdf") {
          // Handle PDF file
          // No preview for PDF, you can customize this part
          setImagePreview(reader.result);
          // setBase64(reader.result as string);
        } else if (
          file.type === "application/msword" ||
          file.type ===
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ) {
          // Handle Word file
          setImagePreview(reader.result); // No preview for Word, you can customize this part
          // setBase64(reader.result as string);
        } else if (
          file.type === "application/vnd.ms-excel" ||
          file.type ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        ) {
          // Handle Excel file
          setImagePreview(reader.result); // No preview for Excel, you can customize this part
          // setBase64(reader.result as string);
        } else {
          // Handle other file types (non-image, non-PDF, non-Word, non-Excel)
          setImagePreview(reader.result);
          // setBase64(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const _handleReaderLoaded = (readerEvt: any) => {
    let binaryString = readerEvt.target.result;
    setBase64(btoa(binaryString));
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
          message: t("common:document_uploaded_success"),
          type: "success",
        })
      );
      dispatch(documentUploadFormToggler(false));
      setFile("");
      setImagePreview("");
      setBase64("");
      setName("");
      setSize("");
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
      destroyOnClose={true}
      maskClosable={false}
    >
      <Formik
        initialValues={{
          DocumentName: "",
          DocType: null,
          DocSource: "",
          Description: "",
        }}
        validationSchema={finePaymentSchema}
        onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
          if (!base64) {
            dispatch(
              createNotification({
                message: t("validation:document_upload_Doc_required"),
                type: "error",
              })
            );
            setSubmitting(false);
            return;
          }
          const payload = {
            ...data,
            Id: 0,
            Base64StringContent: base64,
            fileSize: size,
            FileExtension:
              "." + name?.slice(((name?.lastIndexOf(".") - 1) >>> 0) + 2),
            KeyValue: keyValue,
            DocSource: docSource,
          };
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
                  submitButton={undefined}
                  component={Inputs.Select}
                  optionFilterProp="children"
                  allowClear
                  loading={documentTypeListStatus === "loading"}
                  label={t("form:document_upload_label_DocType")}
                  placeholder={t("form:document_upload_placeholder_DocType")}
                >
                  {console.log(documentTypeList, docSource)}
                  {_.filter(documentTypeList, (item) =>
                    docSource === "AGC" ||
                    docSource === "BRC" ||
                    docSource === "CTQ" ||
                    docSource === "LBT"
                      ? item.code === "Other"
                      : item
                  )?.map((item: any, index: any) => (
                    <SelectOption.Option
                      key={`fine-payment-type-list-item-${
                        item?.id + "-" + item?.name + index
                      }`}
                      value={item?.id}
                    >
                      {locale === "ar" ? item?.arabicName : item?.englishName}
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
                <UploadSection>
                  <p>{t("form:document_upload_label_UploadFile")}</p>
                  {imagePreview === "" ? (
                    <UploadContainer>
                      <Icons.Upload />
                      <div
                        style={{
                          paddingLeft: 16,
                          paddingRight: 16,
                          paddingTop: 9,
                          paddingBottom: 9,
                          background: "#616569",
                          borderRadius: 100,
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 10,
                          display: "inline-flex",
                          height: "30px",
                        }}
                      >
                        <div
                          style={{
                            color: "white",
                            fontSize: 12,
                            fontFamily: "Inter",
                            fontWeight: "400",
                            lineHeight: 12,
                            wordWrap: "break-word",
                          }}
                        >
                          {t("common:document_upload_label_browsw_files")}
                        </div>
                        <input
                          type="file"
                          name="avatar"
                          id="file"
                          accept=".jpef, .png, .jpg, .pdf, .doc, .docx, .xls, .xlsx"
                          onChange={photoUpload}
                          src={imagePreview}
                        />
                      </div>
                    </UploadContainer>
                  ) : file.type === "application/pdf" ||
                    file.name.endsWith(".pdf") ? (
                    <PreviewWrap>
                      <img
                        src="https://cdn4.iconfinder.com/data/icons/file-extensions-1/64/pdfs-512.png"
                        alt="PDF Preview"
                      />
                    </PreviewWrap>
                  ) : file.type === "application/msword" ||
                    file.type ===
                      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
                    file.name.endsWith(".doc") ||
                    file.name.endsWith(".docx") ? (
                    <PreviewWrap>
                      <img
                        src="https://cdn.icon-icons.com/icons2/3053/PNG/512/microsoft_word_alt_macos_bigsur_icon_189946.png"
                        alt="Word Document Preview"
                      />
                    </PreviewWrap>
                  ) : file.type === "application/vnd.ms-excel" ||
                    file.type ===
                      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
                    file.name.endsWith(".xls") ||
                    file.name.endsWith(".xlsx") ? (
                    <PreviewWrap>
                      <img
                        src="https://cdn.icon-icons.com/icons2/3053/PNG/512/microsoft_excel_alt_macos_bigsur_icon_189978.png"
                        alt="Excel Preview"
                      />
                    </PreviewWrap>
                  ) : (
                    <PreviewWrap>
                      <img src={imagePreview} alt="Icone adicionar" />
                    </PreviewWrap>
                  )}

                  {imagePreview === "" ? null : (
                    <ButtonContainer>
                      <Buttons.Ghost onClick={() => remove()}>
                        <Icons.TrashRed />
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
