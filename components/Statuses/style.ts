import styled, { css } from "styled-components";

export const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
`;

export const Label = styled.p<{ color: string }>`
  color: ${(props) => props.color};
  font-size: 14px;
  font-weight: 600;
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          margin-right: 4px;
        `
      : css`
          margin-left: 4px;
        `}
`;
