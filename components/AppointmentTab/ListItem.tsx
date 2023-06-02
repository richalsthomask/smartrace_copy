import React from "react";
import {
  Icon,
  IconContainer,
  ListItemStyled,
  SubTextContainer,
  SubTitle,
  SubTitleWrap,
  TextContainer,
  Title,
} from "./style";
import Icons from "../Icons";
import Image from "next/image";

function ListItem({ bordered = true }: { bordered: boolean }) {
  return (
    <ListItemStyled bordered={bordered}>
      <IconContainer>
        <Icon>
          <Image
            src="/logos_apache-camel.png"
            width={36}
            height={36}
            alt={"appointment_icon_image"}
          />
        </Icon>
      </IconContainer>
      <TextContainer>
        <Title>Abril Fatface Al-Farouq</Title>
        <SubTextContainer>
          <SubTitleWrap>
            <Icons.ProfileCircle />
            <SubTitle>Jaber Ahmed</SubTitle>
          </SubTitleWrap>
          <SubTitleWrap>
            <Icons.Calendar />
            <SubTitle>Aug 21, 2022</SubTitle>
          </SubTitleWrap>
        </SubTextContainer>
      </TextContainer>
    </ListItemStyled>
  );
}

export default ListItem;
