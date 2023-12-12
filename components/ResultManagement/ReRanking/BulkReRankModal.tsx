import React from "react";
import { formModalTwoToggler } from "../../../store/slices/commonSlice";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import { Col, Row, Space } from "antd";
import Buttons from "../../Buttons";

function BulkReRankModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalTwoVisible } = useSelector((state: any) => state.common);

  const { reRankButtonLoader, cancelRankButtonLoader } = useSelector(
    (state: any) => state.reRank
  );

  const submitBulkReRankAll = async () => {};

  const submitBulkReRankPublicOnly = async () => {};

  return (
    <Modal
      title={t("common:re_rank_bulk_re_rank_modal_title")}
      footer={false}
      open={formModalTwoVisible}
      onCancel={() => {
        dispatch(formModalTwoToggler(false));
      }}
      width={550}
      destroyOnClose
      maskClosable={false}
    >
      <Row gutter={[16, 8]}>
        <Col span={24}>
          <div
            style={{
              margin: "15px 0",
            }}
          >
            {t("common:re_rank_bulk_re_rank_confirm_text")}
          </div>
        </Col>
      </Row>
      <Row justify="end">
        <Col>
          <Space>
            <Buttons.Button
              filled={false}
              onClick={() => {
                dispatch(formModalTwoToggler(false));
              }}
            >
              {t("common:button_text_cancel")}
            </Buttons.Button>

            <Buttons.Button
              onClick={() => {
                submitBulkReRankAll();
              }}
              loading={reRankButtonLoader === "loading"}
            >
              {t("common:button_re_rank_all")}
            </Buttons.Button>

            <Buttons.Button
              onClick={() => {
                submitBulkReRankPublicOnly();
              }}
              loading={cancelRankButtonLoader === "loading"}
            >
              {t("common:button_re_rank_public_only")}
            </Buttons.Button>
          </Space>
        </Col>
      </Row>
    </Modal>
  );
}

export default BulkReRankModal;
