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
    color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-menu-submenu-selected > .ant-menu-submenu-title {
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
