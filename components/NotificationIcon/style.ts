import styled from "styled-components";

export const NotificationIconStyled = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  border-radius: 13px;
  border: 1px solid ${(props) => props.theme.colors.MERCURY};
  a {
    margin-top: 7px;
  }
`;
