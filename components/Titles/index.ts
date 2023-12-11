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

export const TableBlackText = styled.p<TableBlackTextProps>`
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.BLACK};
  ${(props) =>
    props.noWrap
      ? css`
          /* white-space: normal; */
          max-width: 500px;
        `
      : css`
          white-space: nowrap;
        `}
`;

export const TableYellowText = styled.p`
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.NOTYOCHEESE};
  white-space: nowrap;
`;

export const TableGreyText = styled.p`
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.MILLIONGREY};
  white-space: nowrap;
`;

interface TabTitleProps {
  readonly active: boolean;
}
interface TableBlackTextProps {
  readonly noWrap: boolean;
}
