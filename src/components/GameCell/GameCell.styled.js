import styled from "styled-components";

export const CellStyle = styled.button`
  background-color: ${(props) => props.isWinningCell ? props.theme.colors.yellow : props.theme.colors.secondary};
  color: ${(props) => props.theme.colors.primary};
  font-size: 3rem;
  border: none;
  width: 10rem;
  height: 10rem;
  border-radius: 2.5rem;
  box-shadow: 5px 10px ${(props) => props.theme.colors.cream};
  cursor: pointer;
  padding: 3rem;
  display: flex;
justify-content: center;
align-items: center;

  .markedItem * {
    fill: ${(props) => props.theme.colors.primary};
    stroke: ${(props) => props.theme.colors.primary};
  }

  .outlineIcon * {
    stroke: ${(props) => props.theme.colors.primary};
    stroke-width: 0;
  }

  &:hover {
    .outlineIcon * {
      stroke-width: 2;
    }
  }
`;