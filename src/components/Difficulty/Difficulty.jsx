import { Box } from "./Difficulty.style";
import { DifficultyList } from "./Difficulty.style";
import { Item } from "./Difficulty.style";
import { Heading } from "./Difficulty.style";
import { Hardness } from "./Difficulty.style";

export const Difficulty = ({ difficulty }) => {
  return (
    <Box>
      <Heading>Difficulty</Heading>
      <DifficultyList>
        <Item easy={difficulty}>
          <Hardness easy={difficulty}>Easy</Hardness>
        </Item>
        <Item medium={difficulty}>
          <Hardness medium={difficulty}>Medium</Hardness>
        </Item>
        <Item hard={difficulty}>
          <Hardness hard={difficulty}>Hard</Hardness>
        </Item>
      </DifficultyList>
    </Box>
  );
}