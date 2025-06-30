import styled, { css } from "styled-components";

export const LoginSectionStyled = styled.div`
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  background: url("https://www.dubaicrc.ae/img/bannerbg.svg");
`;
export const LeftBlock = styled.div`
  width: 60%;
  height: 100%;
  img {
    transform: scaleX(-1);
    max-width: 100%;
    height: auto;
  }
`;
export const RightBlock = styled.div`
  width: 40%;
  height: 100%;
  display: flex;
  align-items: center;
  background-size: cover;
  min-height: 100vh;
  position: relative;
  background-attachment: fixed;
`;

export const FormContainer = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  max-width: 600px;
  border-radius: 8px;
  flex-direction: column;
  justify-content: center;
  padding: 70px 30px;
  background: ${(props) => props.theme.colors.MIDNIGHTPINESDIMMED10};
`;

export const ForgotPasswordContainer = styled.div`
  margin: 20px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  a {
    color: ${(props) => props.theme.colors.MIDNIGHTPINES};
  }
`;
