import styled, { css } from "styled-components";

export const TopMenuStyled = styled.div`
  max-width: 85% !important;
  .ant-menu-horizontal {
    border: none !important;
  }
  .ant-menu-overflow-item {
    color: ${(props) => props.theme.colors.GREYOFDARKNESS} !important;
  }
  .ant-menu-item-selected {
    border-radius: 4px !important;
    padding: 8px, 12px, 8px, 12px !important;
    color: ${(props) => props.theme.colors.ROCKYCREEK} !important;
    background: ${(props) => props.theme.colors.BAISEWHITE} !important;
  }
  .ant-menu-submenu-selected > .ant-menu-submenu-title {
    /* background: ${(props) => props.theme.colors.NOTYOCHEESE}; */
    color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }

  .ant-menu-overflow-item::after {
    border: none !important;
  }
`;

export const RightBlock = styled.div`
  display: flex;
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          margin-right: auto;
        `
      : css`
          margin-left: auto;
        `}
`;
