
declare module 'react-native-config' {
  export interface NativeConfig {
      API_URL?: string | undefined;
      ABHA_API_URL?: string | undefined;
      GOOGLE_MAP_API_KEY?:string | undefined;
  }
  
  export const Config: NativeConfig
  export default Config
}