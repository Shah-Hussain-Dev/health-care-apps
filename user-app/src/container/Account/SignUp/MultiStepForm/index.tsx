import {ImageBackground, StyleSheet, View} from 'react-native';
import React from 'react';
import SignUpPhoneNumber from './SignUpPhoneNumber';
import { Colors } from 'configs';

import Toast from 'react-native-toast-message';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import { getToastConfig } from 'utils/toastNotification/notifications';
import LinearGradient from 'react-native-linear-gradient';
import { ScrollView } from 'react-native';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import { responsiveHeight } from 'react-native-responsive-dimensions';

const toastConfig = getToastConfig();
const SignUpPhone = () => {
      const {theme,isDarkMode} =useTheme();
  
  return (
    <View  style={styles.container}>
      <ImageBackground
                  source={isDarkMode ? BACKGROUND_IMAGE.bg_dark_1 : BACKGROUND_IMAGE.bg_light}
                  style={{ paddingTop:getStatusBarHeight()+20,height:responsiveHeight(120)}}
                  blurRadius={10}
                   >
      <SignUpPhoneNumber/>
                  </ImageBackground>
      <Toast autoHide={true} position="top" config={toastConfig} />
    </View>
  );
};

export default SignUpPhone;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.White,
  },
  header: {
    // marginTop: 10,
    paddingLeft: 20,

    width:'100%',
    flexDirection:'row',
    paddingVertical: 10,

  },
  headerContainer:{
    height: '100%',
  }
  
});
