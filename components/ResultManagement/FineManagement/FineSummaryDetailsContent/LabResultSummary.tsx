import React from "react";
import CardTitle from "../../../CustomCard/CardTitle";
import Card from "../../../../components/CustomCard";
import { useTranslation } from "react-i18next";
import { Col, Row } from "antd";
import {
  DetailItem,
  DetailLabel,
  DetailValue,
  FormContainer,
} from "../../style";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";

function LabResultSummary() {
  const { t } = useTranslation();
  const { locale } = useRouter();

  const { fineSummaryDetails, fineSummaryDetailsStatus } = useSelector(
    (state: any) => state.fine
  );

  return (
    <Card
      title={
        <CardTitle
          title={t("common:fine_sumary_lab_result_summary_card_title")}
          subTitle={false}
        />
      }
    >
      <FormContainer>
        <Row gutter={[16, 8]}>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <DetailLabel>
                {t("form:lab_test_update_label_EventName")}
              </DetailLabel>
              <DetailValue>
                {locale === "ar"
                  ? fineSummaryDetails?.LabResultDetails?.RaceResult
                      ?.RegistartionDetails?.Event?.EventsNameA
                  : fineSummaryDetails?.LabResultDetails?.RaceResult
                      ?.RegistartionDetails?.Event?.EventsNameE}
              </DetailValue>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <DetailLabel>
                {t("form:lab_test_update_label_RaceName")}
              </DetailLabel>
              <DetailValue>
                {
                  fineSummaryDetails?.LabResultDetails?.RaceResult
                    ?.RegistartionDetails?.Races?.RaceDisplayName
                }
              </DetailValue>
            </DetailItem>
          </Col>
          <Col xs={24} sm={24} md={24} lg={12} xl={12} xxl={12}>
            <DetailItem>
              <DetailLabel>
                {t("form:lab_test_update_label_RoundName")}
              </DetailLabel>
              <DetailValue>
                {locale === "ar"
                  ? fineSummaryDetails?.LabResultDetails?.RaceResult
                      ?.RegistartionDetails?.Round?.RoundNameA
                  : fineSummaryDetails?.LabResultDetails?.RaceResult
                      ?.RegistartionDetails?.Round?.RoundNameE}
              </DetailValue>
            </DetailItem>
          </Col>
        </Row>
      </FormContainer>
    </Card>
  );
}

export default LabResultSummary;
