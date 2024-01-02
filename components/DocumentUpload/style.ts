import styled from "styled-components";

export const UploadContainer = styled.div<{
  top: number;
  width: number;
  height: number;
}>`
  width: ${(props) => props.width}px;
  height: ${(props) => props.height}px;
  padding-top: 14px;
  padding-bottom: 14px;
  padding-left: 5px;
  padding-right: 5px;
  background: #edeae3;
  border-radius: 14px;
  border: 1px #616569 dotted;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 32;
  display: inline-flex;

  svg {
    width: 80px;
    height: 80px;
    transition: all 1s;
  }

  img {
    width: ${(props) => props.width}px;
    height: ${(props) => props.height}px;
    border-radius: 12px;
    transition: all 1s;
  }

  input[type="file"] {
    opacity: 0;
    position: absolute;
    border-radius: 100%;
    cursor: pointer;
    z-index: 99999;
    width: 145px;
    height: 145px;
  }
`;

export const UploadSection = styled.div<{
  width: number;
}>`
  position: relative;
  margin-top: 0;
  margin-bottom: 15px;
  width: ${(props) => props.width}px;
  p {
    margin: 0;
  }
`;
export const ButtonContainer = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 8px;
  right: 0;
  width: 30px;
  height: 30px;
  border: 1px solid ${(props) => props.theme.colors.SURFGREEN};
  background: ${(props) => props.theme.colors.WHITE};
  border-radius: 100%;
`;
