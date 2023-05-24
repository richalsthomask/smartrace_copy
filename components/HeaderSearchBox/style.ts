import styled from "styled-components";

export const HeaderSearchBoxStyled = styled.div`
  margin-bottom: 16px;
  .ant-input {
    background: ${(props) => props.theme.colors.CHEFSHAT};
  }
  input::placeholder {
    color: ${(props) => props.theme.colors.RIVERVALLEY};
  }
`;
