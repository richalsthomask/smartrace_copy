import styled, { css } from "styled-components";

export const ProfileSectionStyled = styled.div`
  position: relative;
  margin-left: 10px;
  margin-right: 10px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  .ant-avatar {
    width: 44px;
    height: 44px;
    display: flex;
    border-radius: 13px;
    justify-content: center;
    align-items: center;
  }
`;
export const NameSectionStyled = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.5;
  ${(props) =>
    props.theme.dir === "rtl"
      ? css`
          text-align: right;
          margin-right: 10px;
        `
      : css`
          margin-left: 10px;
          text-align: left;
        `}
`;
export const NameStyled = styled.div`
  font-size: 15px;
  font-weight: 500;
  margin: 0;
  color: ${(props) => props.theme.colors.BLACK};
`;
export const SubNameStyled = styled.div`
  font-size: 13px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.SILVERSNIPPET};
`;
