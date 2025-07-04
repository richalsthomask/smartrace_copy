import React, { useEffect } from "react";
import { getTarsisLocations } from "../../../store/slices/tarsisAppointmentSlice";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import UpdateLocationForm from "./UpdateLocationForm";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";

function UpdateLocationFormModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalThreeVisible } = useSelector((state: any) => state.common);

  useEffect(() => {
    // dispatch(getTarsisLocations({}) as any);
  }, [dispatch]);

  return (
    <Modal
      title={t("common:tarsis_update_location_modal_title_update_location")}
      footer={false}
      open={formModalThreeVisible}
      onCancel={() => {
        dispatch(formModalThreeToggler(false));
      }}
      width={900}
      destroyOnClose={true}
      maskClosable={false}
    >
      <UpdateLocationForm />
    </Modal>
  );
}

export default UpdateLocationFormModal;
