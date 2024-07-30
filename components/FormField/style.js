import styled, { css } from "styled-components";

const FormItemStyled = styled.div`
  .ant-form-item-label {
    font-size: 15px !important;
    // font-weight: 400 !important;
    font-weight: bold;
    color: ${(props) => props.theme.colors.BLACK};
  }
  ${(props) =>
    props.leftAlign &&
    css`
      direction: rtl;
    `}
`;

export default FormItemStyled;
