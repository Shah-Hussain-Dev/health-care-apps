import { Colors } from 'configs';
import {StyleSheet, Platform} from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

export const CELL_SIZE = responsiveWidth(13);
export const CELL_BORDER_RADIUS = 8;
export const DEFAULT_CELL_BG_COLOR = '#fff';
export const NOT_EMPTY_CELL_BG_COLOR = '#3557b7';
export const ACTIVE_CELL_BG_COLOR = '#fff';

const styles = StyleSheet.create({
  codeFieldRoot: {
    height: CELL_SIZE,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  loginImageContainer: {
    // paddingVertical: responsiveHeight(4),
  },
  cell: {
    marginHorizontal: 4,
    height: CELL_SIZE,
    borderWidth: 1,
    // borderColor:Colors.borderColor,
    width: CELL_SIZE,
    textAlignVertical: 'center',
    // lineHeight: CELL_SIZE - responsiveFontSize(1),
    ...Platform.select({web: {lineHeight: 65}}),
    fontSize: responsiveFontSize(3),
    textAlign: 'center',
    borderRadius: CELL_BORDER_RADIUS,
    // color: Colors.Dark,
    fontWeight: 'bold',
    // borderWidth:1,
    

    // IOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    // Android
    // elevation: 3,
  },

  // =======================

  root: {
    minHeight: 800,
    padding: 20,
  },
  title: {
    paddingTop: 50,
    color: '#000',
    fontSize: 25,
    fontWeight: '700',
    textAlign: 'center',
    paddingBottom: 40,
  },
  icon: {
    width: 217 / 2.4,
    height: 158 / 2.4,
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  subTitle: {
    paddingTop: 30,
    color: '#000',
    textAlign: 'center',
  },
  nextButton: {
    marginTop: 30,
    borderRadius: 60,
    height: 60,
    backgroundColor: '#3557b7',
    justifyContent: 'center',
    minWidth: 300,
    marginBottom: 100,
  },
  nextButtonText: {
    textAlign: 'center',
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
  },
});

export default styles;