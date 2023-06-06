import styled, { css } from "styled-components";

export const Title = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 6px;
  color: ${(props) => props.theme.colors.BLACKSWAN};
`;

export const SubTitle = styled.h2`
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.MILLIONGREY};
`;

export const TabTitle = styled.h2<TabTitleProps>`
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  ${(props) =>
    props.active
      ? css`
          color: ${(props) => props.theme.colors.BLACK};
        `
      : css`
          color: ${(props) => props.theme.colors.GLADEYE};
        `}
`;

export const TableBlackText = styled.p`
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.BLACK};
`;

export const TableGreyText = styled.p`
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.MILLIONGREY};
`;

interface TabTitleProps {
  readonly active: boolean;
}
