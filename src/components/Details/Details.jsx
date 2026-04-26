import { BiTimeFive } from "react-icons/bi";
import { RiPieChart2Line } from "react-icons/ri";
import { IoStatsChartOutline } from "react-icons/io5";

import { Info } from "./Details.style";
import { Text } from "./Details.style";

export const Details = ({ time, servings, calories }) => {
  return (
    <Info>
      <Text><BiTimeFive/> {time} min</Text>
      <Text><RiPieChart2Line/> {servings} servings</Text>
      <Text><IoStatsChartOutline/> {calories} calories</Text>
    </Info>
  );
};
