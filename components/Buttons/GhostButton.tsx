import { Button } from "antd";
import React from "react";
import styled from "styled-components";

function GhostButton({
  children,
  ...props
}: {
  children: React.ReactNode;
  [x: string]: any;
}) {
  return (
    <GhostButtonStyled
      {...props}
      ghost
      style={{
        padding: 0,
        border: "none",
      }}
    >
      {children}
    </GhostButtonStyled>
  );
}

export default GhostButton;

const GhostButtonStyled = styled(Button)`
  &:hover {
    border-color: #ffff !important;
  }
`;
