import styled, { css } from "styled-components";

export const SiderStyled = styled.div`
  .ant-layout-sider {
    max-width: 280px !important;
    min-width: 280px !important;
    width: 280px !important;
    height: 100%;
  }
  .custom-sidebar-menu {
    width: 280px !important;
  }
  .custom-sidebar-menu .ant-menu-item {
    width: 248px;
    height: 42px !important;
    border-radius: 6px;
    margin: 4px 16px;
  }
  .custom-sidebar-menu .ant-menu-item-selected {
    background: ${(props) => props.theme.colors.NOTYOCHEESE};
    color: ${(props) => props.theme.colors.BLACKSWAN};
  }
  .ant-layout-sider-trigger {
    width: 280px !important;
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
