import styled from "styled-components";

export const UploadContainer = styled.div`
  width: 100%;
  height: 100%;
  padding-top: 14px;
  padding-bottom: 14px;
  background: "#EDEAE3";
  border-radius: 14px;
  border: 1px #616569 dotted;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  display: flex;

  svg {
    width: 80px;
    height: 80px;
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

export const PreviewWrap = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 14px;
  border: 1px #616569 dotted;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  display: flex;
  img {
    position: absolute;
    width: 98%;
    height: 98%;
    border-radius: 12px;
    object-fit: contain;
    max-height: 200px;
    max-width: 200px;
  }
`;

export const UploadSection = styled.div`
  position: relative;
  margin-top: 0;
  margin-bottom: 15px;
  width: 200px;
  height: 200px;
  max-width: 200px;

  p {
    margin: 0;
  }
`;
export const ButtonContainer = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 20px;
  right: 0;
  width: 30px;
  height: 30px;
  /* border: 1px solid ${(props) => props.theme.colors.SURFGREEN};
  background: ${(props) => props.theme.colors.WHITE}; */
  border-radius: 100%;
`;
