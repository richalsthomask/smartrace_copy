import React, { Fragment } from "react";
import { ButtonSection, ContentHeaderStyled, TitleSection } from "./style";
import { SubTitle, Title } from "../Titles";
import { Breadcrumb } from "antd";
import Icons from "../Icons";
import { colors } from "../../lib/constants";

function ContentHeader({
  title,
  subTitle,
  breadCrumb,
  breadCrumbs,
  buttonSectionChildren,
}: {
  title: string;
  subTitle: string;
  breadCrumb: boolean;
  breadCrumbs: [];
  buttonSectionChildren: React.ReactNode;
}) {
  console.log("buttonSectionChildren", buttonSectionChildren);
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
      <ButtonSection>{buttonSectionChildren}</ButtonSection>
    </ContentHeaderStyled>
  );
}

export default ContentHeader;
