import styled, { css } from "styled-components";

export const Wrapper = styled.div`
  margin-bottom: 24px;
`;

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 16px;
  padding: 0 20px;
  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const TabLabel = styled.div`
  display: flex;
  align-items: center;
`;

export const ServiceCardStyled = styled.div<ServiceCardStyledProps>`
  height: 110px;
  display: flex;
  position: relative;
  flex-direction: column;
  align-items: flex-start;
  @media (max-width: 992px) {
    &:nth-child(2) {
      border: none;
    }
  }
  @media (max-width: 768px) {
    border: none;
  }
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          margin-left: 28px;
        `
      : css`
          margin-right: 28px;
        `}
  ${(props) =>
    props.border
      ? css`
          ${(props) =>
            props.theme.dir === "rtl"
              ? css`
                  border-left: 1px solid
                    ${(props) => props.theme.colors.MERCURY};
                `
              : css`
                  border-right: 1px solid
                    ${(props) => props.theme.colors.MERCURY};
                `}
        `
      : css`
          border: none;
        `}
`;

export const IconContainer = styled.div`
  position: absolute;
  top: 0;
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          right: 0;
        `
      : css`
          left: 0;
        `}
`;

export const Icon = styled.div<IconProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background-color: ${(props) => props.bgColor};
  border-radius: 50%;
`;

export const TextContainer = styled.div`
  margin-top: auto;
`;

interface ServiceCardStyledProps {
  readonly border: boolean;
}

interface IconProps {
  readonly bgColor: string;
}
