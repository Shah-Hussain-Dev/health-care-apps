import { Colors } from "configs";

interface ValueColor {
    color: string;
    value: number;
  }
  
  const colorMapping: ValueColor[] = [
    // if the value is is less than 30 and greater than 0 then apply this color
    { color: Colors.RedNeonFuchsia, value: 0 },
    // if the value is greater than 30 and less than 50 then apply this color
    { color: Colors.Orange, value: 30 },
    // if the value is greater than 50 and less than 75 then apply this color
    { color: Colors.BlueCrayola, value: 50 },
    // if the value is greater than 75 and less than 100 then apply this color
    { color: Colors.Malachite, value: 75 },
  ];
  
  export const getValueColor = (value: any): string => {
    if (isNaN(value)) {
      return Colors.Gray; // Return a default color for invalid values
    }
  
    for (let i = 0; i < colorMapping.length; i++) {
      if (value >= colorMapping[i].value) {
        if (i + 1 < colorMapping.length && value < colorMapping[i + 1].value) {
          return colorMapping[i].color;
        } else if (i + 1 === colorMapping.length) {
          return colorMapping[i].color;
        }
      }
    }
  
    return Colors.Gray; // Default color if value is greater than the maximum range
  };