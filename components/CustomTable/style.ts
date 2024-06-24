import styled, { css } from "styled-components";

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
      white-space: nowrap;
    }
  }
  .selected-race-row,
  .selected-round-row {
    background: ${(props) => props.theme.colors.BLIZZARD};
  }
  .sheikh-race-row {
    background: ${(props) => props.theme.colors.HOLYWHITE};
  }
  .mix-public-only-race-row {
    background: ${(props) => props.theme.colors.LIGHTCYAN};
  }
  .lab-test-red-row {
    background: ${(props) => props.theme.colors.CAFFEINATEDCINNAMON};
    .ant-table-cell > p {
      color: ${(props) => props.theme.colors.WHITE} !important;
    }
  }
  .reg-test-red-row {
    background: ${(props) => props.theme.colors.RED};
    .ant-table-cell > p {
      color: ${(props) => props.theme.colors.WHITE} !important;
    }
  }
  .blood-urine-test-result-pending {
    background: ${(props) => props.theme.colors.CAFFEINATEDCINNAMON};
    .ant-table-cell > p {
      color: ${(props) => props.theme.colors.WHITE} !important;
    }
  }
  /* .selected-round-row {
    background: ${(props) => props.theme.colors.UNICORNSILVER};
  } */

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
  .ant-pagination {
    padding-left: 24px;
    padding-right: 24px;
  }
  .ant-pagination-item-active {
    border: 1px solid ${(props) => props.theme.colors.NOTYOCHEESE} !important;
    a {
      color: ${(props) => props.theme.colors.NOTYOCHEESE};
    }
  }
  .ant-pagination-prev,
  .ant-pagination-next,
  .ant-pagination-item {
    padding: 8px 14px 8px 14px;
    border: 1px solid ${(props) => props.theme.colors.SATINWHITE};
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 36px;
    box-shadow: 0px 1px 2px 0px
      ${(props) => props.theme.colors.MIDNIGHTPINESDIMMED10};
  }
  .ant-pagination-total-text {
    ${(props) =>
      props.theme.dir === "rtl"
        ? css`
            margin-left: auto;
          `
        : css`
            margin-right: auto;
          `}
  }
  .ant-select-selector {
    padding: 8px 14px 8px 14px;
    border: 1px solid ${(props) => props.theme.colors.SATINWHITE};
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 36px !important;
    box-shadow: 0px 1px 2px 0px
      ${(props) => props.theme.colors.MIDNIGHTPINESDIMMED10};
  }
  .ant-select-item-option-active {
    background: ${(props) => props.theme.colors.NOTYOCHEESEDIMMED30} !important;
  }
  .ant-table-cell:has(.red-table-cell) {
    background: red !important;
  }
  .ant-table-cell:has(.yellow-table-cell) {
    background: yellow !important;
  }
`;
