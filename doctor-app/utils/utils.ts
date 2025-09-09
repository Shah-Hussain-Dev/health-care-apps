import { Dimensions } from "react-native";

const { width: screenWidth } = Dimensions.get('window');
export const isTablet = screenWidth >= 600;

export function capitalizeFirstLetter(str:string) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}