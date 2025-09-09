import { Dimensions, StyleSheet } from "react-native"
import { Colors} from "configs"
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions"
import scale from "utils/scale"
import Theme, { getStatusBarHeightForAll } from "style/Theme"
import Fonts from "configs/Fonts"

export const styles = StyleSheet.create({
    containerMain: {
      flex: 1,
    },
    flex: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    btnOutline: {
      width: responsiveWidth(93),
      paddingVertical: responsiveHeight(2),
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    },
    profileImage: {
      height: responsiveWidth(15),
      width: responsiveWidth(15),
      borderRadius: responsiveWidth(15),
      borderColor: Colors.Malachite,
    },
    container: {
      ...Theme.flexRow,
      borderRadius: 5,
      flex: 1,
      paddingHorizontal: 10,
    },
    title: {
      fontSize: scale(20),
      fontWeight: '200',
      marginTop: 10,
      marginBottom: 0,
      color: Colors.primary,
      fontFamily: Fonts.Regular,
    },
    contentContainerStyle: {
      justifyContent: 'center',
      zIndex: 99,
    },
    nutritionsBtn: {
      borderLeftWidth: 1,
      borderRightWidth: 1,
      borderColor: Colors.White,
    },
    notification: {
      position: 'absolute',
      right: 20,
      zIndex: 10,
    },
    greetingContainer: {
      alignItems: 'center',
      borderBottomLeftRadius: 40,borderBottomRightRadius:40,
      paddingTop:responsiveHeight(1),
    },
    nutritionsText: {
      fontSize: responsiveFontSize(2),
      fontFamily: Fonts.SemiBold,
    },
    profilePhotoContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    reportContainer: {
      marginTop: 20,
    },
    listContainer: {
      paddingVertical: 10,
    },
    card: {
      justifyContent: 'center',
    },
    inputContainer: {
      marginBottom: 20,
    },
    inputField: {
      flex: 1,
      borderColor: Colors.Isabelline,
      borderWidth: 1,
      backgroundColor: 'white',
      borderRadius: 5,
      paddingHorizontal: 10,
      paddingVertical: 10,
      marginBottom: 20,
      fontSize: 15,
      color: Colors.Gray,
      fontFamily: Fonts.Regular,
    },
    avatar: {
      borderWidth: 2,
      marginRight: 10,
      height: responsiveWidth(12),
      width: responsiveWidth(12),
      borderRadius: responsiveWidth(10),
      borderColor: Colors.Malachite,
    },
    itemContainer: {
      elevation: 5,
      shadowColor: '#52006A',
      width: Dimensions.get('screen').width - 53,
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: '#fff',
      borderRadius: 20,
      paddingHorizontal: 20,
      marginVertical: 10,
      alignItems: 'center',
      alignSelf: 'center',
    },
    shadowProp: {
      shadowColor: '#171717',
      shadowOffset: {width: -2, height: 4},
      shadowOpacity: 0.2,
      shadowRadius: 3,
    },
    image: {
      width: 50,
      height: 50,
      borderRadius: 50,
      marginTop: 30,
    },
    pdf: {
      width: 50,
      height: 50,
      borderRadius: 50,
    },
    profile: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    name: {
      fontSize: 13,
      fontWeight: 'bold',
      marginVertical: 5,
    },
    mobile: {
      fontSize: 16,
    },
    detailsType: {
      fontSize: 18,
      fontWeight: 'bold',
      color: Colors.primary,
      fontFamily: Fonts.Regular,
    },
    time: {
      fontSize: 12,
      textAlign: 'center',
    },
    date: {
      fontSize: 12,
      marginHorizontal: 10,
      textAlign: 'center',
    },
    timeContainer: {
      flexDirection: 'row',
      padding: 2,
      justifyContent: 'space-between',
    },
    item: {
      marginTop: scale(16),
      borderWidth: 1,
      borderColor: '#dedede',
    },
    checkReport: {
      fontSize: scale(18),
      fontWeight: 'bold',
      marginTop: 20,
      marginBottom: 0,
      color: Colors.primary,
      fontFamily: Fonts.Regular,
    },
    checkReportBtn: {
      backgroundColor: Colors.primary,
      width: 80,
      borderRadius: 10,
    },
    logo: {
      width: scale(150),
      paddingTop: getStatusBarHeightForAll,
      height: scale(80),
      alignSelf: 'center',
    },
    toastContainerError: {
      zIndex: 999,
      height: 65,
      width: Dimensions.get('screen').width / 1.2,
      backgroundColor: '#fff',
      elevation: 4,
      padding: 10,
      borderRadius: 8,
      alignItems: 'center',
      flexDirection: 'row',
      borderLeftWidth: 5,
      borderLeftColor: 'red',
    },
    toastContainerSuccess: {
      zIndex: 999,
      height: 65,
      width: Dimensions.get('screen').width / 1.2,
      backgroundColor: '#fff',
      elevation: 4,
      padding: 10,
      borderRadius: 8,
      alignItems: 'center',
      flexDirection: 'row',
      borderLeftWidth: 5,
      borderLeftColor: 'green',
    },
    toastError: {
      fontSize: scale(14),
      color: 'red',
      fontWeight: 'bold',
      marginRight: 4,
    },
    toastSuccess: {
      fontSize: scale(14),
      color: 'green',
      fontWeight: 'bold',
      marginRight: 4,
    },
    toastMsg1: {fontSize: 16, fontWeight: 'bold'},
  });