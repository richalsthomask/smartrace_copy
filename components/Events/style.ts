import styled from "styled-components";
import Buttons from "../Buttons";

export const TabButtonSection = styled.div`
  display: flex;
  align-items: center;
  background: ${(props) => props.theme.colors.NOTYOCHEESEDIMMED30};
  border-radius: 8px;
  margin-bottom: 5px;
`;

export const StepButton = styled(Buttons.Button)``;
