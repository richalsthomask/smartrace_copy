import React from "react";
import {
  BoxItem,
  CountContentContainer,
  Label,
  Value,
} from "../Services/CountContent/style";
import { useSelector } from "react-redux";
import { Skeleton } from "antd";

function DashboardCounts({ placeToShow }: { placeToShow: string }) {
  const { dashboardCountStatus, dashboardCount } = useSelector(
    (state: any) => state.dashboard
  );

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
        <Value>{334974}</Value>
        <Label>Camels</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>{28701}</Value>
        <Label>Participants</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>{0}</Value>
        <Label>Registration in past 7 Days</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>{0}</Value>
        <Label>Registration in coming 7 Days</Label>
      </BoxItem>
    </CountContentContainer>
  ) : placeToShow === "bottom" ? (
    <CountContentContainer noPadding>
      <BoxItem active={false} onClick={() => {}}>
        <Value>{0}</Value>
        <Label>Lab Test Pending</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>{0}</Value>
        <Label>Verification Pending</Label>
      </BoxItem>
      <BoxItem active={false} onClick={() => {}}>
        <Value>{2022}</Value>
        <Label>Rounds Without Video</Label>
      </BoxItem>
    </CountContentContainer>
  ) : null;
}

export default DashboardCounts;
