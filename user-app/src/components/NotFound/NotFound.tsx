import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewComponent,
  ViewStyle,
} from 'react-native';
import React from 'react';
import {LOTTIE} from 'assets/lottifies';
import Fonts from 'configs/Fonts';
import {
  responsiveHeight,
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import LottieView from 'lottie-react-native';
import {useNavigation} from '@react-navigation/native';
import {Colors} from 'configs';
import {PlusIcon} from 'react-native-heroicons/solid';

type Props = {
  title: string;
  btnTitle?: string;
  subTitle?: string;
  btnBorder?: string;
  height?: number;
  borderRadius?: number;
  onPress?: () => void;
  btnColor?: string;
  btnEnable?: boolean;
  iconUrl?: string;
  style?: StyleProp<ViewStyle>;
  route?: {name: never; key?: string | undefined; params: never};
};

const NotFound = ({
  title,
  iconUrl,
  btnBorder,
  borderRadius,
  onPress,
  height = 65,
  btnTitle,
  subTitle,
  route,
  btnEnable = true,
  btnColor,
  style,
}: Props) => {
  const {navigate} = useNavigation();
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
          source={iconUrl ? iconUrl : LOTTIE.dataNotFound}
          autoPlay
          loop
          style={{height: responsiveHeight(30), width: responsiveHeight(50)}}
        />
        {title && (
          <Text
            className="text-red-400 "
            style={{
              fontSize: responsiveFontSize(2),
              fontFamily: Fonts.SemiBold,
              // lineHeight: responsiveFontSize(2),
              marginTop: -20,
            }}>
            {title}
          </Text>
        )}
        {subTitle && (
          <Text
            numberOfLines={2}
            className="text-slate-600 mt-1 text-center "
            style={{
              fontSize: responsiveFontSize(1.7),
              width: responsiveWidth(80),
              fontFamily: Fonts.Regular,
              lineHeight: responsiveFontSize(2),
            }}>
            {subTitle}
          </Text>
        )}

        {btnEnable && (
          <TouchableOpacity
            onPress={onPress}
            className=" py-2 px-3  mt-4 flex-row items-center gap-x-1 "
            style={{
              borderRadius: borderRadius ? borderRadius : 5,
              borderWidth: 1,
              borderColor: btnBorder ? btnBorder : Colors.borderColor,
            }}>
            <PlusIcon size={17} color={btnColor} />
            <Text style={{color: btnColor ? btnColor : Colors.Dark}}>
              {btnTitle}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default NotFound;
