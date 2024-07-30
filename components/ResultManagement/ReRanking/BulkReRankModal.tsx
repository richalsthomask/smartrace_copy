import React from "react";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import { Col, Row, Skeleton, Space } from "antd";
import Buttons from "../../Buttons";
import {
  bulkReRank,
  getAsynchReRankProcessStatus,
} from "../../../store/slices/reRankingSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function BulkReRankModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  const { reRankButtonLoader, cancelRankButtonLoader, filters } = useSelector(
    (state: any) => state.reRank
  );
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const submitBulkReRankAll = async () => {
    const data = {
      EventId: filters?.eventId || "",
      RaceId: filters?.raceId || "",
      RoundId: filters?.roundId || "",
      IsRerankPublic: "False",
    };
    const resultAction = await dispatch(bulkReRank(data) as any);
    if (bulkReRank.fulfilled.match(resultAction)) {
      dispatch(getAsynchReRankProcessStatus({}) as any);
      dispatch(
        createNotification({
          message: t("common:lab_result_bulk_re_rank_all_success"),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
    }
  };

  const submitBulkReRankPublicOnly = async () => {
    const data = {
      EventId: filters?.eventId || "",
      RaceId: filters?.raceId || "",
      RoundId: filters?.roundId || "",
      IsRerankPublic: "True",
    };
    const resultAction = await dispatch(bulkReRank(data) as any);
    if (bulkReRank.fulfilled.match(resultAction)) {
      dispatch(getAsynchReRankProcessStatus({}) as any);
      dispatch(
        createNotification({
          message: t("common:lab_result_bulk_re_rank_public_only_success"),
          type: "success",
        })
      );
      dispatch(formModalTwoToggler(false));
    }
  };

  return (
    <Modal
      title={t("common:re_rank_bulk_re_rank_modal_title")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={550}
      destroyOnClose={true}
      maskClosable={false}>
      <Row gutter={[16, 8]}>
        <Col span={24}>
          {localizedStringByCodeStatus === "loading" ? (
            <Skeleton paragraph active />
          ) : (
            <div
              style={{
                margin: "15px 0",
              }}>
              {localizedStringByCode ||
                t("common:re_rank_bulk_re_rank_confirm_text")}
            </div>
          )}
        </Col>
      </Row>
      <Row justify="end">
        <Col>
          <Space>
            <Buttons.Button
              filled={false}
              onClick={() => {
                dispatch(formModalTwoToggler(false));
              }}>
              {t("common:button_text_cancel")}
            </Buttons.Button>

            <Buttons.Button
              onClick={() => {
                submitBulkReRankAll();
              }}
              loading={reRankButtonLoader === "loading"}>
              {t("common:button_re_rank_all")}
            </Buttons.Button>

            <Buttons.Button
              onClick={() => {
                submitBulkReRankPublicOnly();
              }}
              loading={cancelRankButtonLoader === "loading"}>
              {t("common:button_re_rank_public_only")}
            </Buttons.Button>
          </Space>
        </Col>
      </Row>
    </Modal>
  );
}

export default BulkReRankModal;
