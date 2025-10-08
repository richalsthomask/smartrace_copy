import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { documentListColumns } from "../../lib/columns";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { TableLoader } from "../Loaders";
import NotFound from "../NotFound";
import Table from "../../components/CustomTable";
import { ITEMS_PER_PAGE } from "../../lib/constants";
import {
  deleteDocument,
  getDocumentList,
  getDocumentSource,
} from "../../store/slices/documentSlice";
import { createNotification } from "../../store/slices/toastNotificationSlice";
import axiosInstance from "../../apis";
import { Alert } from "antd";

function DocumentList({
  keyValue,
  docSource,
}: {
  keyValue: any;
  docSource: string;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [documentDownloadError, setDocumentDownloadError] = useState<any>(null);
  const [documentDownloadingLoader, setDocumentDownloadingLoader] =
    useState<boolean>(false);
  const [downloadingDocumentId, setDownloadingDocumentId] = useState<any>(null);

  const { documentList, documentListStatus, TotalRecords } = useSelector(
    (state: any) => state.document
  );

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const paginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: TotalRecords,
    onChange: handleTableChange,
    showSizeChanger: true,
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, pageSize]);

  const fetchData = () => {
    // dispatch(getDocumentSource({}) as any);
    // Calculate the beginIndex and endIndex based on the current page and pageSize
    const beginIndex = (currentPage - 1) * pageSize;
    const endIndex = currentPage * pageSize - 1;
    // Make your API call here with the beginIndex and endIndex
    // Pass any additional parameters required by your API
    dispatch(
      getDocumentList({
        beginIndex: beginIndex,
        endIndex: endIndex,
        keyValue: keyValue,
        docSource: docSource,
      }) as any
    );
  };

  const handleDeleteDocument = async (id: any) => {
    const resultAction = await dispatch(deleteDocument({ Id: id }) as any);
    if (deleteDocument.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:document_delete_success"),
          type: "success",
        })
      );
    }
  };

  const handleDownloadDocument = async (record: any) => {
    setDocumentDownloadError(null);
    setDocumentDownloadingLoader(true);
    setDownloadingDocumentId(record?.Id);

    try {
      const response = await axiosInstance.post("Document/downloadDocument", {
        Id: record?.Id,
      });

      if (
        response?.status === 200 &&
        response?.data?.success &&
        response?.data?.isVersionOK &&
        !response?.data?.isInMaintenence &&
        response?.data?.data
      ) {
        const base64Str = response?.data?.data?.Base64StringContent || "";
        const decodedData = atob(base64Str);
        const byteNumbers = new Array(decodedData.length);
        for (let i = 0; i < decodedData.length; i++) {
          byteNumbers[i] = decodedData.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);

        const extension = record?.FileExtension?.replace(".", "").toLowerCase();
        const mimeTypeMap: Record<string, string> = {
          png: "image/png",
          jpg: "image/jpeg",
          jpeg: "image/jpeg",
          gif: "image/gif",
          pdf: "application/pdf",
          doc: "application/msword",
          docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          xls: "application/vnd.ms-excel",
          xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          txt: "text/plain",
        };
        const mimeType = mimeTypeMap[extension] || "application/octet-stream";

        const blob = new Blob([byteArray], { type: mimeType });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${record?.DocumentName}${record?.FileExtension}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        setDocumentDownloadingLoader(false);
      } else {
        setDocumentDownloadingLoader(false);
        setDocumentDownloadError(response?.data?.message);
      }
    } catch (error) {
      setDocumentDownloadError(t(`common:document_download_error`));
    }
  };

  return (
    <Fragment>
      {documentDownloadError ? (
        <Alert
          message={documentDownloadError}
          type="error"
          showIcon
          closable
          style={{ width: "100%", marginBottom: "10px" }}
        />
      ) : null}
      {documentListStatus === "loading" ? (
        <TableLoader />
      ) : documentList?.length < 1 ? (
        <NotFound description={t("common:no_documents")} />
      ) : (
        <Table
          columns={documentListColumns(
            t,
            router?.locale,
            handleDeleteDocument,
            handleDownloadDocument,
            documentDownloadingLoader,
            downloadingDocumentId
          )}
          dataSource={documentList}
          scroll={{ x: 1000 }}
          currentPage={currentPage}
          onChange={handleTableChange}
          rowKey={(row: { Id: any }) => row.Id}
          pagination={paginationConfig}
        />
      )}
    </Fragment>
  );
}

export default DocumentList;
