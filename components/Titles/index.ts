import styled from "styled-components";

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
