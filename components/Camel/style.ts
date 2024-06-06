import styled, { css } from "styled-components";

export const CamelDetails = styled.div`
  padding: 10px;
  background: ${(props) => props.theme.colors.WASHME};
  border-radius: 8px;
  margin-bottom: 15px;
`;

export const DetailItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
`;

export const Label = styled.p`
  font-size: 14px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.DEEPRESERVOIR};
`;

export const Value = styled.p`
  margin: 5px;
  color: ${(props) => props.theme.colors.MIDNIGHTPINES};
`;

export const SwitchWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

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
  margin-bottom: 15px;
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
  ${(props) =>
    props.active &&
    css`
      background-color: ${(props) => props.theme.colors.NOTYOCHEESE};
    `}
`;

export const CountValue = styled.h4`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.BLACKSWAN};
`;
export const CountLabel = styled.p`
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
