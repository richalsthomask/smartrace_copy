import React from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../../components/CustomModal";
import { formModalThreeToggler } from "../../../store/slices/commonSlice";
import { Col, Row, Space } from "antd";
import Buttons from "../../Buttons";

function BulkFineModal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { formModalThreeVisible } = useSelector((state: any) => state.common);

  return (
    <Modal
      title={t("common:lab_results_bulk_fine_modal_title")}
      footer={false}
      open={formModalThreeVisible}
      onCancel={() => {
        dispatch(formModalThreeToggler(false));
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

            <Buttons.Button onClick={() => {}}>
              {t("common:button_fine_all")}
            </Buttons.Button>

            <Buttons.Button onClick={() => {}}>
              {t("common:button_fine_public_only")}
            </Buttons.Button>
          </Space>
        </Col>
      </Row>
    </Modal>
  );
}

export default BulkFineModal;
