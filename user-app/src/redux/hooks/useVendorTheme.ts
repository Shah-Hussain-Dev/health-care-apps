import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSelector } from "react-redux";
import { setVendorConfig } from "redux/reducers/vendorSlice";
import { RootState, store } from "redux/store/store";
import { ThemeConfig } from "vendor/themeConfig";

const useVendorTheme = async (): Promise<ThemeConfig | null> =>  {
  try {
    const storedTheme = await AsyncStorage.getItem('vendorTheme');
    if (storedTheme) {
      const vendorTheme: ThemeConfig = JSON.parse(storedTheme);
      store.dispatch(setVendorConfig(vendorTheme));
      return vendorTheme;
    }
  } catch (error) {
    console.error('Failed to retrieve or parse vendor theme from AsyncStorage:', error);
  }
  return null;
  };
  
  export default useVendorTheme;