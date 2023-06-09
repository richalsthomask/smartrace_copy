import styled, { css } from "styled-components";

export const SiderStyled = styled.div<SiderStyledProps>`
  .ant-layout-sider {
    ${(props) =>
      props.collapsed
        ? css`
            max-width: 80px !important;
            min-width: 80px !important;
            width: 80px !important;
          `
        : css`
            max-width: 280px !important;
            min-width: 280px !important;
            width: 280px !important;
          `}
    height: 100%;
  }
  .ant-menu-item,
  .ant-menu-submenu-title {
    padding: 12px !important;
  }
  .custom-sidebar-menu {
    ${(props) =>
      props.collapsed
        ? css`
            width: 80px !important;
          `
        : css`
            width: 280px !important;
          `}
  }
  .custom-sidebar-menu .ant-menu-item,
  .ant-menu-submenu-title {
    ${(props) =>
      props.collapsed
        ? css`
            width: 70px;
            margin: 4px 4px;
          `
        : css`
            width: 248px;
            margin: 4px 16px;
          `}
    height: 42px !important;
    border-radius: 6px;
  }

  .custom-sidebar-menu .ant-menu-item-selected {
    background: ${(props) => props.theme.colors.NOTYOCHEESE};
    color: ${(props) => props.theme.colors.BLACKSWAN};
  }
  .custom-sidebar-menu .ant-menu-submenu-selected > .ant-menu-submenu-title {
    /* background: ${(props) => props.theme.colors.NOTYOCHEESE}; */
    color: ${(props) => props.theme.colors.NOTYOCHEESE} !important;
  }
  .ant-layout-sider-trigger {
    ${(props) =>
      props.collapsed
        ? css`
            width: 80px !important;
          `
        : css`
            width: 280px !important;
          `}
  }

  //logo
  .logo-vertical {
    width: 100%;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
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

interface SiderStyledProps {
  readonly collapsed: boolean;
}
