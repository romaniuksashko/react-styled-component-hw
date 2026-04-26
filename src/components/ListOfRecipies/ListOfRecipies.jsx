import { Recipe } from "../Recipe/Recipe";

import { List } from "./ListOfRecipies.style";

let n = 0;

export const ListOfRecipies = ({ data }) => {
  return (
    <List>
      {data.map(({ name, time, servings, calories, difficulty, image }) => {
        return (
          <Recipe key={n += 1} name={name} time={time} servings={servings} calories={calories} difficulty={difficulty} image={image} />
        )
      })}
    </List>
  );
};