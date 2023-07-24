import styled, { css } from "styled-components";

export const ExtraContentContainer = styled.div`
  display: flex;
  width: 100%;
  padding: 10px 20px;
  .ant-space {
    ${(props) =>
      props.theme.dir === "rtl"
        ? css`
            margin-right: auto;
          `
        : css`
            margin-left: auto;
          `}
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 10px 0;
  button {
    ${(props) =>
      props.theme.dir === "rtl"
        ? css`
            margin-right: auto;
          `
        : css`
            margin-left: auto;
          `}
  }
`;

export const ScheduleFormCamelAgeButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  button {
    margin-right: 5px;
    margin-bottom: 5px;
  }
`;

export const UpdateLocationFormTarsisLocationButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  button {
    margin-right: 5px;
    margin-bottom: 5px;
  }
`;
