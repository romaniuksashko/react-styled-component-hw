import { Details } from "../Details/Details";
import { Difficulty } from "../Difficulty/Difficulty";
import { Picture } from "../Picture/Picture";
import { Title } from "../Title/Title";

export const Recipe = ({ name, time, servings, calories, difficulty, image }) => {
  return (
    <li>
      <Picture alt={name} src={image} difficulty={difficulty} />
      <Title name={name} />
      <Details time={time} servings={servings} calories={calories} />
      <Difficulty difficulty={difficulty} />
    </li>
  )
};