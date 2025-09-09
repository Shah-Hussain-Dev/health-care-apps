import React, {memo, useCallback} from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  Image,
  ViewStyle,
  View,
  ColorValue,
} from 'react-native';
import {Colors} from 'configs';
import Theme, {getStatusBarHeightForAll} from 'style/Theme';
import {useNavigation} from '@react-navigation/native';
import {ICON} from 'images/Icon';

import Text from 'elements/Text';
import scale from 'utils/scale';
import {
  responsiveFontSize,
  responsiveScreenWidth,
} from 'react-native-responsive-dimensions';
import Fonts from 'configs/Fonts';
import {ArrowLeftIcon, ChevronLeftIcon} from 'react-native-heroicons/solid';
import { useTheme } from 'configs/theme/ThemeProvider';

export interface ButtonIconHeaderProps {
  onPress?: () => void;
  marginLeft?: number;
  marginRight?: number;
  icon?: string;
  tintColor?: ColorValue;
  backgroundColor?: string;
  borderColor?: string;
  style?: ViewStyle;
  title?: string;
  showBackButton?: boolean;
  titleColor?: string;
  children?:React.ReactNode
}

const ButtonIconHeader = memo(
  ({
    onPress,
    style,
    marginLeft,
    marginRight,
    borderColor,
    backgroundColor,
    showBackButton,
    icon = 'back',
    tintColor='black',
    title,
    titleColor="black",
  }: ButtonIconHeaderProps) => {
    const {goBack} = useNavigation();
    const _onPress = useCallback(() => {
      if (onPress) {
        onPress();
      } else {
        goBack();
      }
    }, [onPress]);
    const {theme} = useTheme();
    return (
      <View style={styles.containerMain}>
        <TouchableOpacity
          style={[
            styles.container,
            style,
            {
              marginLeft: marginLeft ? marginLeft : 0,
              marginRight: marginRight ? marginRight : 0,
              borderColor: borderColor || Colors.Platinum,
              backgroundColor:backgroundColor ,
            },
          ]}
          onPress={_onPress}>
          {/* <ArrowLeftIcon size={20} color={'black'} /> */}
          <ChevronLeftIcon size={20} color={tintColor}/>
          {/* <Image source={ICON[`${icon}`]} style={{tintColor: title ? 'black':tintColor,height:20,width:20}} /> */}
        </TouchableOpacity>
        <Text
          size={responsiveFontSize(2)}
          style={{
            color:titleColor || Colors.Dark,
            fontFamily: Fonts.Regular,
            textTransform:'capitalize',
            lineHeight: responsiveFontSize(2.5),
          }}
          marginLeft={20}>
          {title}
        </Text>
      </View>
    );
  },
);

export default ButtonIconHeader;

const styles = StyleSheet.create({
  container: {
    width: responsiveScreenWidth(10),
    height: responsiveScreenWidth(10),
    borderRadius: 50,
    borderWidth: 1,

    ...Theme.center,
  },
  containerMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop:20
  },
});
