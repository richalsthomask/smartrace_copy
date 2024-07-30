import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../components/CustomModal";
import { documentViewerToggler } from "../../store/slices/commonSlice";
import DocumentList from "./DocumentList";

function DocumentViewer({
  keyValue,
  docSource,
}: {
  keyValue: any;
  docSource: string;
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { documentViewerVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:document_viewer_modal_title")}
      footer={false}
      open={documentViewerVisible}
      onCancel={() => {
        dispatch(documentViewerToggler(false));
      }}
      width={1000}
      destroyOnClose={true}
      maskClosable={false}
    >
      <DocumentList keyValue={keyValue} docSource={docSource} />
    </Modal>
  );
}

export default DocumentViewer;
