import React from "react";
import {
  BoxItem,
  CountContentContainer,
  Label,
  Value,
} from "../Services/CountContent/style";
import { useSelector } from "react-redux";
import { Skeleton } from "antd";
import _ from "lodash";
import { useTranslation } from "react-i18next";

function DashboardCounts({ placeToShow }: { placeToShow: string }) {
  const { t } = useTranslation();

  const { dashboardCountStatus, dashboardCount } = useSelector(
    (state: any) => state.dashboard
  );
  console.log("dashboardCount", dashboardCount);
  return dashboardCountStatus === "loading" ? (
    <CountContentContainer noPadding>
      <Skeleton.Button
        style={{
          padding: "30px",
          margin: "10px",
          width: "355px",
          height: "120px",
        }}
      />
      <Skeleton.Button
        style={{
          padding: "30px",
          margin: "10px",
          width: "355px",
          height: "120px",
        }}
      />
      <Skeleton.Button
        style={{
          padding: "30px",
          margin: "10px",
          width: "355px",
          height: "120px",
        }}
      />
      <Skeleton.Button
        style={{
          padding: "30px",
          margin: "10px",
          width: "355px",
          height: "120px",
        }}
      />
    </CountContentContainer>
  ) : placeToShow === "top" ? (
    <CountContentContainer noPadding>
      <BoxItem active={false} onClick={() => {}}>
        <Value>
          {
            _.find(
              dashboardCount,
              (item) => item?.RoleName === "SmartRace_CamelCount"
            )?.FigureValue
          }
        </Value>
        <Label>{t("common:dashboard_count_label_camel")}</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>
          {
            _.find(
              dashboardCount,
              (item) => item?.RoleName === "SmartRace_PartcipantCount"
            )?.FigureValue
          }
        </Value>
        <Label>{t("common:dashboard_count_label_participant")}</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>
          {
            _.find(
              dashboardCount,
              (item) => item?.RoleName === "SmartRace_RegistrationForPastRace"
            )?.FigureValue
          }
        </Value>
        <Label>
          {t("common:dashboard_count_label_registration_for_past_race", {
            duration: _.find(
              dashboardCount,
              (item) => item?.RoleName === "SmartRace_RegistrationForPastRace"
            )?.Duration,
          })}
        </Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>
          {
            _.find(
              dashboardCount,
              (item) =>
                item?.RoleName === "SmartRace_RegsitrationForUpcominRaces"
            )?.FigureValue
          }
        </Value>
        <Label>
          {t("common:dashboard_count_label_registration_for_upcoming_race", {
            duration: _.find(
              dashboardCount,
              (item) =>
                item?.RoleName === "SmartRace_RegsitrationForUpcominRaces"
            )?.Duration,
          })}
        </Label>
      </BoxItem>
    </CountContentContainer>
  ) : placeToShow === "bottom" ? (
    <CountContentContainer noPadding>
      <BoxItem active={false} onClick={() => {}}>
        <Value>
          {
            _.find(
              dashboardCount,
              (item) => item?.RoleName === "SmartRace_LabTestPending"
            )?.FigureValue
          }
        </Value>
        <Label>{t("common:dashboard_count_label_lab_test_pending")}</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>
          {
            _.find(
              dashboardCount,
              (item) => item?.RoleName === "SmartRace_VerificationPending"
            )?.FigureValue
          }
        </Value>
        <Label>{t("common:dashboard_count_label_verification_pending")}</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>
          {
            _.find(
              dashboardCount,
              (item) => item?.RoleName === "SmartRace_RoundsWithoutVideos"
            )?.FigureValue
          }
        </Value>
        <Label>{t("common:dashboard_count_label_rounds_without_video")}</Label>
      </BoxItem>
    </CountContentContainer>
  ) : null;
}

export default DashboardCounts;
