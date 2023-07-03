import styled from "styled-components";

export const SwitchStyled = styled.div`
  .ant-switch {
    font-size: 18px;
    position: relative;
    background: ${(props) => props.theme.colors.RIVERVALLEY};
    width: 120px;
    height: 28px;
    .ant-switch-handle {
      position: absolute;
      top: 6px;
      left: 6px;
      width: 16px;
      height: 16px;
    }
  }
  .ant-switch-inner {
    margin: 4px;
  }
  .ant-switch-checked {
    background: ${(props) => props.theme.colors.NOTYOCHEESE};
    .ant-switch-handle {
      position: absolute;
      top: 6px;
      width: 16px;
      height: 16px;
      left: 98px;
    }
  }
`;
