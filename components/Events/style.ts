import styled, { css } from "styled-components";
import Buttons from "../Buttons";

export const TabButtonSection = styled.div`
  display: flex;
  align-items: center;
  background: ${(props) => props.theme.colors.NOTYOCHEESEDIMMED10};
  border-radius: 8px;
  margin-bottom: 5px;
  padding: 10px;
`;

export const StepButton = styled(Buttons.Ghost)<StepButtonProps>`
  color: ${(props) => props.theme.colors.MELLOWEDGOLD} !important;
  font-size: 16px !important;
  ${(props) =>
    props.active &&
    css`
      color: ${(props) => props.theme.colors.WESTSIDE} !important;
      font-weight: bold !important;
      font-size: 18px !important;
    `}
`;

interface StepButtonProps {
  readonly active: boolean;
}
