const Colors = {
  primary:"#1b9ed9",
  // primary:"#2574FF",
  secondary:"#8fc641",
  MalachiteOpacity: '#C1FFC1',
  lightGreen:'#b2ffb2',
  Green100:"#dcfce7",
  GreenLight:"#98FB98",
  borderColor:"#f1f2f3",
  lightPrimary:"#b7e3f6",
  HeadingColor:"#313A34",
  SubHeading:"#647067",
  lightGray:"#E3E4E3",
  Gray:"#61677A",
  // '#007BFF', '#00BFFF'
  GradientHeaderPrimary:"#007BFF",
  GradientHeaderSecondary:"#00BFFF",
  Dark: 'rgba(20, 20, 21, 1)',
  Beluga: 'rgba(27, 27, 28, 1)',
  DarkBG: '#1E293B',
  White: '#FFFFFF',
  WhiteOpacity: 'rgba(255,255,255,0.4)',
  BlackOpacity: 'rgba(0,0,0,0.3)',
  Blue: '#2F54EB',
  LightPink: '#FFB6C1',
  Tomato: '#FF6347',
  ForestGreen: '#228B22',
  TealBlue: '#12b2b3',
  TiffanyBlue: '#12B2B3',
  TiffanyBlueOpacity: 'rgba(18, 178, 179, 0.4)',
  TealBlue20: '#12b2b320',
  TurquoiseBlue: '#56E0E0',
  Snow: '#FAFAFA',
  Isabelline: '#F0F0F0',
  GrayBlue: '#9393AA',
  BlueCrayola: '#2574FF',
  Platinum: '#E0E0E0',
  DarkJungleGreen: '#1E1F20',
  DarkJungleGreenOpacity: 'rgba(30, 31, 32, 0.2)',
  ModalBackground: '#1E1F2068',
  Malachite: '#00D65B',
  DarkNavy: '#020433',
  MediumTurquoise: '#53D0EC',
  DodgerBlue: '#1DA1F2',
  Jade: '#0EAD69',
  OysterBay: '#D9F3F3',
  PinkOrange: '#FE9870',
  WhiteSmoke: '#F6F6F6',
  GrayBoder: '#E5E5EA',
  GrayBoder1: '#7D8699',
  GrayBoder2: '#D8D8D8',
  GrayBorder4: '#7789A1',
  //Red:
  RedNeonFuchsia: '#FA4169',
  RedNeonFuchsiaOpacity: 'rgba(250,65,105,0.4)',
  Red: '#FF0000',
  //Black:
  Black: '#000000',
  Black68: '#00000068',
  Black34: '#00000034',
  //Orange:
  Orange: '#FE9870',
  Warning:"#ffc107",
  //Blue
  bDazzledBlue: '#3B5998',
  //Shadow
  boxShadow: 'rgba(0, 64, 128, 0.04)',
  //BottomSheet
  BottomSheetColor: '#1d1f1f',
  //White
  White20: '#FFFFFF20',
  DarkGreen:"#19926F",
  BrandGreenLight:"#8DB253",
  WhiteSpaceBottom: '#FDFDFD',
  WhiteText: 'rgba(196, 196, 198, 1)',
  Placeholder: 'rgba(97, 97, 101, 1)',
  BorderColor: 'rgba(49, 49, 51, 1)',
};

export const DarkGradient = [Colors.Dark,Colors.Gray]
export const ButtonGradientColor  = [ '#007BFF','rgba(61,245,167,1)']
export function hexToRgba(hex, alpha = 1) {
  let r = 0, g = 0, b = 0;

  // Handle 3-digit hex
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  }
  // Handle 6-digit hex
  else if (hex.length === 7) {
    r = parseInt(hex[1] + hex[2], 16);
    g = parseInt(hex[3] + hex[4], 16);
    b = parseInt(hex[5] + hex[6], 16);
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
export default Colors;
