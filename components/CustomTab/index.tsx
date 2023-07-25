import React from "react";
import { Tabs } from "antd";
import styled, { css } from "styled-components";
import { colors } from "../../lib/constants";

const TabStyled = styled.div`
  .ant-tabs-tab {
    margin: 0 20px !important;
    .ant-tabs-tab-btn {
      font-size: 16px;
      font-weight: 500;
    }
  }
  .ant-tabs-rtl {
    margin: 0 20px;
  }
  .ant-tabs-tab-active {
    .ant-tabs-tab-btn {
      color: ${(props) => props.theme.colors.BLACK} !important;
    }
  }
  .ant-tabs-tab:hover {
    color: ${(props) => props.theme.colors.NOTYOCHEESE};
  }
  .ant-tabs-top > .ant-tabs-nav::before {
    border-bottom: 1px solid ${(props) => props.theme.colors.MERCURY} !important;
  }
  .ant-tabs-ink-bar {
    background: ${(props) => props.theme.colors.BLACK};
  }
`;

function CustomTab({ ...props }) {
  return (
    <TabStyled>
      <Tabs
        {...props}
        tabBarStyle={{
          color: colors.GLADEYE,
        }}
      />
    </TabStyled>
  );
}

export default CustomTab;
