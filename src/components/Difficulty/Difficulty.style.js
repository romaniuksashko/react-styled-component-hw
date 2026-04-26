import styled from "styled-components";

export const Box = styled.div`
  background-color: white;
  border-radius: 20px;
  padding: 5px;
`;

export const DifficultyList = styled.ul`
  list-style: none;
  display: flex;
  gap: 5px;
  justify-content: center;
`;

export const Item = styled.li`
  padding: 10px;
  border-radius: 20px;
  background-color: ${props => props.easy === 0 ? "#FA7070" : props.medium === 1 ? "#FA7070" : props.hard === 2 ? "#ff0000" : "#FFF7D9"};
`;

export const Heading = styled.h4`
  text-align: center;
  margin: 5px 0;
`;

export const Hardness = styled.p`
  color: ${props => props.easy === 0 ? "#ffffff" : props.medium === 1 ? "#ffffff" : props.hard === 2 ? "#ffffff" : "" };
`;