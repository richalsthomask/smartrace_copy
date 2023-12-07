import styled from "styled-components";

export const FormContainer = styled.div`
  padding: 0 20px;
`;
export const DetailItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const DetailLabel = styled.p`
  font-size: 14px;
  color: ${(props) => props.theme.colors.NIGHTSKY};
`;
export const DetailValue = styled.p`
  font-size: 14px;
  font-weight: bold;
  color: ${(props) => props.theme.colors.RIVERVALLEY};
`;
