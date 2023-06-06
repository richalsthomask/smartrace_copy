import styled from "styled-components";

export const CustomTableStyled = styled.div`
  thead > tr > th {
    padding: 10px 20px !important;
  }
  tbody > tr > td {
    padding: 14px 20px !important;
    color: ${(props) => props.theme.colors.BLACK};
    border-bottom: 1px solid ${(props) => props.theme.colors.UNICORNSILVER} !important;
  }
  .ant-table-thead {
    .ant-table-cell {
      color: ${(props) => props.theme.colors.BLACKSWAN};
      background: ${(props) => props.theme.colors.VENUSPINK};
      text-transform: uppercase;
      font-size: 12px;
      font-weight: 600;
    }
  }
  .ant-table-wrapper
    .ant-table-container
    table
    > thead
    > tr:first-child
    > *:first-child {
    border-radius: 0;
  }
  .ant-table-wrapper
    .ant-table-container
    table
    > thead
    > tr:first-child
    > *:last-child {
    border-radius: 0;
  }
  .ant-table-wrapper .ant-table-thead > tr > th::before {
    display: none !important;
  }
  .ant-table-measure-row {
    display: none;
  }
`;
