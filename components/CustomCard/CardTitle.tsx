import React from "react";
import styled from "styled-components";

export const Wrapper = styled.div``;

export const Title = styled.h4`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 2px;
  line-height: 24px;
  color: ${(props) => props.theme.colors.BLACK};
`;

export const SubTitle = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 0;
  color: ${(props) => props.theme.colors.ASTRONOMICONGREY};
`;

function CardTitle({
  title,
  subTitle = false,
}: {
  title: string;
  subTitle: string | boolean;
}) {
  return (
    <Wrapper>
      <Title>{title}</Title>
      {subTitle && <SubTitle>{subTitle}</SubTitle>}
    </Wrapper>
  );
}

export default CardTitle;
