import styled, { css } from "styled-components";

export const ContentContainer = styled.div`
  .ant-tabs-nav {
    padding: 10px;
    border-radius: 8px;
    max-height: 235px;
    min-height: 235px;
    background: ${(props) => props.theme.colors.WHITE};
  }
  .ant-tabs-tab {
    margin-bottom: 8px;
    border: none !important;
    background: ${(props) => props.theme.colors.WHITE} !important;
  }
  .ant-tabs-tab-active {
    border-radius: 8px !important;
    background: ${(props) => props.theme.colors.LYNXWHITE} !important;
  }
  .ant-tabs-content-holder {
    border: none;
    ${(props) =>
      props.theme.dir === "rtl"
        ? css`
            margin-right: 24px !important;
          `
        : css`
            margin-left: 24px !important;
          `}
  }
`;

export const FormContainer = styled.div`
  padding: 0 20px;
`;
