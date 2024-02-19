import styled from "styled-components";

export const CamelDetails = styled.div`
  padding: 10px;
  background: ${(props) => props.theme.colors.WASHME};
  border-radius: 8px;
  margin-bottom: 15px;
`;

export const DetailItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
`;

export const Label = styled.p`
  margin: 5px;
  font-size: 14px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.DEEPRESERVOIR};
`;

export const Value = styled.p`
  margin: 5px;
  color: ${(props) => props.theme.colors.MIDNIGHTPINES};
`;

export const SwitchWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;
