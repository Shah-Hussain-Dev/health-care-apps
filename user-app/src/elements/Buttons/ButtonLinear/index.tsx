import React from 'react';
import {Pressable, StyleSheet, TouchableOpacity, ViewStyle} from 'react-native';
import Theme from 'style/Theme';
import {Colors} from 'configs';
import ButtonBorder from '../ButtonBorder';
import LinearColors from 'elements/LinearColors';
import Text from 'elements/Text';
import {useTheme} from 'configs/ChangeTheme';
import Fonts from 'configs/Fonts';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {ActivityIndicator} from 'react-native-paper';
import useLoadTheme from 'hooks/useLoadTheme';
import {CustomText} from 'components/Text/CustomText';
interface ButtonLinearProps {
  title: string;
  style?: ViewStyle;
  className?: string;
  onPress?: () => void;
  children?: any;
  leftChildren?: any;
  styleButton?: ViewStyle;
  disabled?: boolean;
  colors?: string[];
  width?: number;
  height?: number;
  paddingHorizontal?: number;
  white?: boolean;
  dark?: boolean;
  hilight?: boolean;
  loading?: boolean;
}

const ButtonLinear = ({
  title,
  style,
  onPress,
  loading,
  children,
  styleButton,
  leftChildren,
  disabled,
  colors,
  width,
  height,
  paddingHorizontal,
  white,
  className,
  dark,
  hilight,
}: ButtonLinearProps) => {
  const [theme] = useLoadTheme();
  if (disabled) {
    return (
      <TouchableOpacity
      style={[
        styleButton,
        {width: width, height: height, paddingHorizontal: paddingHorizontal},
      ]}
      onPress={onPress}
      disabled={disabled}
      className={className}>
      <LinearColors
        style={{...styles.container, ...style}}
        colors={colors || defaultColors}
        start={{x: 0.0, y: 0.5}}
        
        end={{x: 1.0, y: 0.5}}>
        {leftChildren}
        {loading ? (
          <ActivityIndicator color={Colors.White} />
        ) : (
          <CustomText
            style={{
              fontFamily: Fonts.Regular,
              fontSize: responsiveFontSize(2),
              lineHeight: responsiveFontSize(2.5),
              color: Colors.White,
            }}>
            {title}
          </CustomText>
        )}

        {children}
      </LinearColors>
    </TouchableOpacity>
    );
  }
  const defaultColors: string[] = theme?.primaryColor && [
    theme?.primaryColor,
    theme?.primaryColor,
  ];
  return (
    <TouchableOpacity
      style={[
        styleButton,
        {width: width, height: height, paddingHorizontal: paddingHorizontal},
      ]}
      onPress={onPress}
      disabled={disabled}
      className={className}>
      <LinearColors
        style={{...styles.container, ...style}}
        colors={colors || defaultColors}
        start={{x: 0.0, y: 0.5}}
        
        end={{x: 1.0, y: 0.5}}>
        {leftChildren}
        {loading ? (
          <ActivityIndicator color={Colors.White} />
        ) : (
          <CustomText
            style={{
              fontFamily: Fonts.Regular,
              fontSize: responsiveFontSize(2),
              lineHeight: responsiveFontSize(2.5),
              color: Colors.White,
            }}>
            {title}
          </CustomText>
        )}

        {children}
      </LinearColors>
    </TouchableOpacity>
  );
};

export default ButtonLinear;

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
