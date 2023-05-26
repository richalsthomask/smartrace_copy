import React, { Fragment } from "react";
import { ContentHeaderStyled, TitleSection } from "./style";
import { SubTitle, Title } from "../Titles";
import { Breadcrumb } from "antd";
import Icons from "../Icons";
import { colors } from "../../lib/constants";

function ContentHeader({
  title,
  subTitle,
  breadCrumb,
  breadCrumbs,
}: {
  title: string;
  subTitle: string;
  breadCrumb: boolean;
  breadCrumbs: [];
}) {
  return (
    <ContentHeaderStyled>
      <TitleSection>
        <Title>{title}</Title>
        {breadCrumb ? (
          <Breadcrumb
            items={breadCrumbs}
            separator={<Icons.ChevronRight />}
            style={{
              color: colors.BALIDEEP,
            }}
          />
        ) : (
          <SubTitle>{subTitle}</SubTitle>
        )}
      </TitleSection>
    </ContentHeaderStyled>
  );
}

export default ContentHeader;
