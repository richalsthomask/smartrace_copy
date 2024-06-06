import _ from "lodash";
import React, { Fragment } from "react";
import { useSelector } from "react-redux";
import {
  BoxItem,
  CountContentContainer,
  CountLabel,
  CountValue,
} from "./style";
import { useRouter } from "next/router";
import { Col, Row, Skeleton } from "antd";

function AgeBreedCheckDashboardCountContent() {
  const { locale } = useRouter();
  const {
    ageBreedCheckDashboardCountFetchingStatus,
    ageBreedCheckDashboardCount,
  } = useSelector((state: any) => state.ageBreedCheck);

  return ageBreedCheckDashboardCountFetchingStatus === "loading" ? (
    <CountContentContainer noPadding={true}>
      {_.times(4, (index) => (
        <BoxItem active={false}>
          <Skeleton.Button
            active
            block
            style={{
              height: "100px",
            }}
          />
        </BoxItem>
      ))}
    </CountContentContainer>
  ) : (
    <Fragment>
      {ageBreedCheckDashboardCount?.length > 0 ? (
        <CountContentContainer noPadding={true}>
          {_.map(ageBreedCheckDashboardCount, (item) => (
            <BoxItem active={false}>
              <CountValue>{item?.dataCount}</CountValue>
              <CountLabel>
                {locale === "ar" ? item?.statusNameA : item?.statusNameE}
              </CountLabel>
            </BoxItem>
          ))}
        </CountContentContainer>
      ) : null}
    </Fragment>
  );
}

export default AgeBreedCheckDashboardCountContent;
