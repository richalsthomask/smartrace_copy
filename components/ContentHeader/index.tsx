import React, { Fragment } from "react";
import { ContentHeaderStyled, TitleSection } from "./style";
import { SubTitle, Title } from "../Titles";

function ContentHeader({
  title,
  subTitle,
}: {
  title: string;
  subTitle: string;
}) {
  return (
    <ContentHeaderStyled>
      <TitleSection>
        <Title>{title}</Title>
        <SubTitle>{subTitle}</SubTitle>
      </TitleSection>
    </ContentHeaderStyled>
  );
}

export default ContentHeader;
