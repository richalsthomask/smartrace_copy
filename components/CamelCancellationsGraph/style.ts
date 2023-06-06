import styled, { css } from "styled-components";

export const Wrapper = styled.div`
  width: 100%;
  margin-bottom: 24px;
`;

export const GraphContainer = styled.div`
  padding: 0 20px;
`;

export const LabelContainer = styled.div`
  display: flex;
  align-items: center;
`;
export const CustomTooltipContainer = styled.div`
  padding: 14px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.BLACKSWAN};
`;

export const Label = styled.p`
  color: ${(props) => props.theme.colors.WHITE};
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  margin: 0;
`;

export const LabelDot = styled.p<LabelDotProps>`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${(props) => props.bgColor};
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          margin-left: 4px;
        `
      : css`
          margin-right: 4px;
        `}
`;

interface LabelDotProps {
  readonly bgColor: string;
}
