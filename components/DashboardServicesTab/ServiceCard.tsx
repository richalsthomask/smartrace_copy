import React from "react";
import { Icon, IconContainer, ServiceCardStyled, TextContainer } from "./style";
import { SubTitle, Title } from "../Titles";

function ServiceCard({
  icon,
  border = true,
  title,
  subTitle,
  bgColor,
}: {
  icon: React.ReactNode;
  border: boolean;
  title: string;
  subTitle: string;
  bgColor: string;
}) {
  return (
    <ServiceCardStyled border={border}>
      <IconContainer>
        <Icon bgColor={bgColor}>{icon}</Icon>
      </IconContainer>
      <TextContainer>
        <Title style={{ marginBottom: "-5px" }}>{title}</Title>
        <SubTitle>{subTitle}</SubTitle>
      </TextContainer>
    </ServiceCardStyled>
  );
}

export default ServiceCard;
