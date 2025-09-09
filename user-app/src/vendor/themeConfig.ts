import { Colors } from "configs";
import { IMAGE } from "images/Image";

export interface ThemeConfig {
    primaryColor: string;
    secondaryColor: string;
    brandLogo: string;
    brandName: string;
    id:number;
    tagLine?:string;
    headingTextColor?: string;
  }
  
  export const defaultTheme: ThemeConfig = {
    primaryColor:Colors.primary,
    secondaryColor: Colors.secondary,
    brandLogo: IMAGE.yolo,
    brandName:"YoloHealth",
    headingTextColor:"#fff",
    id:1009,
    tagLine:"Health Care Reimagine"
  };
  
  export const getVendorTheme = (vendorConfig: any): ThemeConfig => {
    return {
      primaryColor: vendorConfig.brandColor.primary,
      secondaryColor: vendorConfig.brandColor.secondary,
      brandLogo: vendorConfig.brandLogo,
      brandName: vendorConfig.brandName,
      id:vendorConfig.id,
      tagLine: vendorConfig.tagLine,
      headingTextColor:vendorConfig.headingTextColor
    };
  };
  