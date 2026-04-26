import styled from "styled-components";

export const Image = styled.img`
  width: 350px;
  height: 350px;
  border-radius: 20px;
  border: ${props => props.hard === 2 ? "red 5px solid" : ""};
`;