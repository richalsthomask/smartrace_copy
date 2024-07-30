import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";
import { Col, Row, Space } from "antd";
import Buttons from "../../Buttons";
import { createNotification } from "../../../store/slices/toastNotificationSlice";
import {
  createBulkFineAll,
  createBulkFinePublicOnly,
} from "../../../store/slices/labResultSlice";

function BulkFineModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalThreeVisible } = useSelector((state: any) => state.common);

  const { filters, buttonLoader, isPublicOnly } = useSelector(
    (state: any) => state.labResult
  );

  const submitBulkFineAll = async () => {
    const data = {
      EventId: filters?.eventId || "",
      RaceId: filters?.raceId || "",
      RoundId: filters?.roundId || "",
      MicrochipNumber: filters?.microchipNumber || "",
      ParticipantId: filters?.participantId || "",
      SampleSerialNumber: filters?.sampleSerialNumber || "",
      TestingDateFrom: filters?.testingDateFrom || "",
      TestingDateTo: filters?.testingDateTo || "",
    };
    const resultAction = await dispatch(createBulkFineAll(data) as any);
    if (createBulkFineAll.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:lab_result_bulk_fine_all_success"),
          type: "success",
        })
      );
      dispatch(formModalThreeToggler(false));
    }
  };

  const submitBulkFinePublicOnly = async () => {
    const data = {
      EventId: filters?.eventId || "",
      RaceId: filters?.raceId || "",
      RoundId: filters?.roundId || "",
      MicrochipNumber: filters?.microchipNumber || "",
      ParticipantId: filters?.participantId || "",
      SampleSerialNumber: filters?.sampleSerialNumber || "",
      TestingDateFrom: filters?.testingDateFrom || "",
      TestingDateTo: filters?.testingDateTo || "",
    };
    const resultAction = await dispatch(createBulkFinePublicOnly(data) as any);
    if (createBulkFinePublicOnly.fulfilled.match(resultAction)) {
      dispatch(
        createNotification({
          message: t("common:lab_result_bulk_fine_public_only_success"),
          type: "success",
        })
      );
      dispatch(formModalThreeToggler(false));
    }
  };

  return (
    <Modal
      title={t("common:lab_results_bulk_fine_modal_title")}
      footer={false}
      open={formModalThreeVisible}
      onCancel={() => {
        dispatch(formModalThreeToggler(false));
      }}
      width={550}
      destroyOnClose={true}
      maskClosable={false}
    >
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <div
            style={{
              margin: "15px 0",
            }}
          >
            {t("common:lab_results_bulk_fine_confirm_text")}
          </div>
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
                submitBulkFineAll();
              }}
              loading={buttonLoader === "loading" && !isPublicOnly}
            >
              {t("common:button_fine_all")}
            </Buttons.Button>

            <Buttons.Button
              onClick={() => {
                submitBulkFinePublicOnly();
              }}
              loading={buttonLoader === "loading" && isPublicOnly}
            >
              {t("common:button_fine_public_only")}
            </Buttons.Button>
          </Space>
        </Col>
      </Row>
    </Modal>
  );
}

export default BulkFineModal;
