import React, { useEffect, useState } from "react";
import RoundTemplateSelecter from "./RoundTemplateSelecter";
import { useDispatch } from "react-redux";
import {
  deleteRoundTemplate,
  getTemplateList,
  resetTemplateDetailList,
} from "../../../store/slices/eventsSlice";
import RoundTemplateList from "./RoundTemplateList";
import RoundTemplateEditFormModal from "./RoundTemplateEditFormModal";
import RoundTemplateAddFormModal from "./RoundTemplateAddFormModal";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import { useTranslation } from "react-i18next";
import PopConfirmModal from "../../PopConfirmModal";

function RoundTemplates() {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedTemplateId, setSelectedTemplateId] = useState<any>(null);
  const [btnLoading, setBtnLoading] = useState(false);
  const [confirmDeleteModalVisible, setConfirmDeleteModalVisible] =
    useState(false);

  useEffect(() => {
    dispatch(getTemplateList({}) as any);
  }, []);

  const handleTemplateDelete = async () => {
    setConfirmDeleteModalVisible(true);
  };

  const handleConfirmTemplateDelete = async () => {
    setBtnLoading(true);
    const resultAction = await dispatch(
      deleteRoundTemplate({ Id: selectedTemplateId }) as any
    );
    if (deleteRoundTemplate.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:rounds_template_delete_successfully"),
          type: "success",
        })
      );
      dispatch(getTemplateList({}) as any);
      dispatch(resetTemplateDetailList());
      setConfirmDeleteModalVisible(false);
      setBtnLoading(false);
    }
  };

  return (
    <div>
      <RoundTemplateSelecter
        setSelectedTemplateId={setSelectedTemplateId}
        handleTemplateDelete={handleTemplateDelete}
        setCurrentPage={setCurrentPage}
        selectedTemplateId={selectedTemplateId}
      />
      <RoundTemplateList
        selectedTemplateId={selectedTemplateId}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
      />
      <RoundTemplateEditFormModal selectedTemplateId={selectedTemplateId} />
      <RoundTemplateAddFormModal />
      <PopConfirmModal
        open={confirmDeleteModalVisible}
        loading={false}
        btnLoading={btnLoading}
        setOpen={setConfirmDeleteModalVisible}
        onClick={() => {
          handleConfirmTemplateDelete();
        }}
        message={t("common:rounds_template_delete_confirm_text")}
      />
    </div>
  );
}

export default RoundTemplates;
