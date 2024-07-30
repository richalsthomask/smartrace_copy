import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { Col, Row, Skeleton, Space } from "antd";
import Buttons from "../../Buttons";
import {
  cancelRank,
  getAsynchReRankProcessStatus,
  reRankRound,
} from "../../../store/slices/reRankingSlice";
import { createNotification } from "../../../store/slices/toastNotificationSlice";

function ReRankModal({ selectedReRankResult }: { selectedReRankResult: any }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { formModalVisible } = useSelector((state: any) => state.common);
  const { reRankButtonLoader, cancelRankButtonLoader } = useSelector(
    (state: any) => state.reRank
  );
  const { localizedStringByCode, localizedStringByCodeStatus } = useSelector(
    (state: any) => state.common
  );

  const submitreRankRound = async () => {
    const data = {
      Id: selectedReRankResult?.Id,
    };
    const resultAction = await dispatch(reRankRound(data) as any);
    if (reRankRound.fulfilled.match(resultAction)) {
      dispatch(getAsynchReRankProcessStatus({}) as any);
      dispatch(
        createNotification({
          message: t("common:re_rank_re_rank_round_success"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
    }
  };

  const submitCancelRank = async () => {
    const data = {
      Id: selectedReRankResult?.Id,
    };
    const resultAction = await dispatch(cancelRank(data) as any);
    if (cancelRank.fulfilled.match(resultAction)) {
      dispatch(getAsynchReRankProcessStatus({}) as any);
      dispatch(
        createNotification({
          message: t("common:re_rank_cancel_rank_round_success"),
          type: "success",
        })
      );
      dispatch(formModalToggler(false));
    }
  };

  return (
    <Modal
      title={t("common:re_rank_re_rank_modal_title")}
      footer={false}
      open={formModalVisible}
      onCancel={() => {
        dispatch(formModalToggler(false));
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
                t("common:re_rank_re_rank_confirm_text")}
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
                dispatch(formModalToggler(false));
              }}>
              {t("common:button_text_cancel")}
            </Buttons.Button>

            <Buttons.Button
              onClick={() => {
                submitCancelRank();
              }}
              loading={cancelRankButtonLoader === "loading"}>
              {t("common:button_text_cancel_rank")}
            </Buttons.Button>

            <Buttons.Button
              onClick={() => {
                submitreRankRound();
              }}
              loading={reRankButtonLoader === "loading"}>
              {t("common:button_text_re_rank")}
            </Buttons.Button>
          </Space>
        </Col>
      </Row>
    </Modal>
  );
}

export default ReRankModal;
