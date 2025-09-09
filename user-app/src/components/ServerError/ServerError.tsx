import React from 'react';
import { View, Image, Text, StyleSheet, StyleProp, ViewStyle, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';

import {LOTTIE} from 'assets/lottifies';
import { height } from 'configs/Const';
import Fonts from 'configs/Fonts';
import { responsiveHeight, responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import { Colors } from 'react-native/Libraries/NewAppScreen';
interface ServerErrorProps {
  errorCode: number;
  title:string,
  subTitle?:string,
  height?:number,
  style?: StyleProp<ViewStyle>
}

const ServerError: React.FC<ServerErrorProps> = ({ errorCode,title,height=65,subTitle,style }) => {
  const getErrorMessage = (code: number): string => {
    switch (code) {
      case 400:
        return "Bad Request";
      case 401:
        return "Unauthorized";
      case 403:
        return "Forbidden";
      case 404:
        return "Not Found";
      case 500:
        return "Internal Server Error";
      case 503:
        return "Service Unavailable";
      default:
        return "Server Error";
    }
  };

  const renderErrorImage = (code: number): any => {
    switch (code) {
      case 400:
        return require('./images/400.png');
      case 401:
        return require('./images/401.png');
      case 403:
        return require('./images/403.png');
      case 404:
        return require('./images/404.png');
      case 500:
        return require('./images/500.png');
      default:
        return require('./images/default.png');
    }
  };

  return (
    <View style={style}>
    <View
      style={{
        height: responsiveHeight(height),
        justifyContent: 'center',
        alignItems: 'center',
        // marginTop: responsiveHeight(4),
      }}>
      <LottieView
        source={LOTTIE.server_error}
        autoPlay
        loop
        style={{height: responsiveHeight(30),width:responsiveHeight(50),}}
      />
     {title &&  <Text
        className="text-red-400 "
        style={{
          fontSize: responsiveFontSize(2),
          fontFamily: Fonts.SemiBold,
          // lineHeight: responsiveFontSize(2),
          marginTop:-20
        }}>
        {title}
      </Text>}
      {subTitle &&  <Text numberOfLines={2}
        className="text-slate-600 mt-1 text-center "
        style={{
          fontSize: responsiveFontSize(1.4),
          width: responsiveWidth(80),
          fontFamily: Fonts.SemiBold,
          lineHeight: responsiveFontSize(2),
        }}>
       {subTitle}
      </Text> }
    </View>
  </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  text: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default ServerError;
