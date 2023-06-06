import styled, { css } from "styled-components";

export const Wrapper = styled.div`
  width: 100%;
  margin-bottom: 24px;
`;

export const ContentWrapper = styled.div`
  padding: 0;
`;

export const ListItemStyled = styled.div<ListItemStyledProps>`
  display: flex;
  align-items: center;
  padding: 24px;
  ${(props) =>
    props.bordered
      ? css`
          border-bottom: 1px solid ${(props) => props.theme.colors.MERCURY};
        `
      : css`
          border: none;
        `}
`;

export const IconContainer = styled.div`
  display: flex;
  align-items: center;
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          margin-left: 16px;
        `
      : css`
          margin-right: 16px;
        `}
`;

export const Icon = styled.div`
  width: 36px;
  height: 36px;
  object-fit: cover;
  img {
    width: 100%;
    height: 100%;
  }
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const SubTextContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const Title = styled.span`
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.BLACK};
`;

export const SubTitle = styled.span`
  font-size: 13px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.GLADEYE};
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          margin-right: 7px;
        `
      : css`
          margin-left: 7px;
        `}
`;

export const SubTitleWrap = styled.div`
  display: flex;
  align-items: center;
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          margin-left: 14px;
        `
      : css`
          margin-right: 14px;
        `}
`;

interface ListItemStyledProps {
  readonly bordered: boolean;
}
