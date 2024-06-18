import styled, { css } from "styled-components";

export const CountContentContainer = styled.div<CountContentContainerProps>`
  padding: 20px;
  ${(props) =>
    props.noPadding &&
    css`
      padding: 20px 0;
    `}
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  margin: -10px;
`;

export const BoxItem = styled.button<BoxItemProps>`
  flex: 1 0 calc(10% - 10px); /* adjust the width percentage and margin to your needs */
  margin: 10px;
  background-color: ${(props) => props.theme.colors.CREAMYCLOUDDREAMS};
  padding: 30px;
  box-sizing: border-box;
  border-radius: 8px;
  justify-content: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: none;
  transition: background-color 0.3s ease;
  max-height: 120px;
  min-height: 120px;
  ${(props) =>
    props.active &&
    css`
      background-color: ${(props) => props.theme.colors.NOTYOCHEESE};
    `};
`;

export const Value = styled.h4`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.BLACKSWAN};
`;
export const Label = styled.p`
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.BLACKSWAN};
`;

interface BoxItemProps {
  readonly active: boolean;
}
interface CountContentContainerProps {
  readonly noPadding: boolean;
}
