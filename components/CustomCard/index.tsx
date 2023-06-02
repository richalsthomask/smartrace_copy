import React from "react";
import { Card } from "antd";
import styled from "styled-components";
import { colors } from "../../lib/constants";

const CardStyled = styled.div`
  .ant-card-head-title {
    padding: 0 !important;
  }
`;

function CustomCard({
  children,
  ...props
}: {
  [x: string]: any;
  children: React.ReactNode;
}) {
  return (
    <CardStyled>
      <Card
        {...props}
        bordered={false}
        bodyStyle={{ padding: "20px 0" }}
        headStyle={{ padding: "0 20px", border: "none" }}
        tabProps={{
          tabBarStyle: {
            color: colors.GLADEYE,
          },
        }}
      >
        {children}
      </Card>
    </CardStyled>
  );
}

export default CustomCard;
