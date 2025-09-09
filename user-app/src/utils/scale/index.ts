import { Constants } from "configs";
const widthDesign = 375;
const heightDesign = 812;
const scale = (size: number, accordingHeight?: boolean) => {
  if (accordingHeight) {
    return (size * Constants.height) / heightDesign;
  }
  return (size * Constants.width) / widthDesign;
};

export const bottomSpacerInList = (index: number, array: string | any[],minBottomSpace:number,maxBottomSpace:number,):number=>{
  return index === array.length - 1 ? maxBottomSpace: minBottomSpace
}
export default scale;
