import styled, { css } from "styled-components";

export const ContentHeaderStyled = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 24px;
  .ant-breadcrumb li:last-child {
    color: ${(props) => props.theme.colors.BALIDEEP};
  }
`;
export const TitleSection = styled.div``;

export const ButtonSection = styled.div`
  display: flex;
  justify-content: space-evenly;
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          margin-right: auto;
        `
      : css`
          margin-left: auto;
        `}
`;
