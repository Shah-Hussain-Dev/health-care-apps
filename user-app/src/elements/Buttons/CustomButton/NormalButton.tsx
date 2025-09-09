import React from 'react';
import {StyleSheet, TouchableOpacity, ViewStyle} from 'react-native';
import Theme from 'style/Theme';
import {Colors} from 'configs';
import ButtonBorder from '../ButtonBorder';
import LinearColors from 'elements/LinearColors';
import Text from 'elements/Text';
import {useTheme} from 'configs/ChangeTheme';
import Fonts from 'configs/Fonts';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { ActivityIndicator } from 'react-native-paper';
interface ButtonProps {
  title: string;
  style?: ViewStyle;
  onPress?: () => void;
  children?: any;
  leftChildren?: any;
  styleButton?: ViewStyle;
  disabled?: boolean;
  colors?: string;
  width?: number;
  height?: number;
  paddingHorizontal?: number;
  white?: boolean;
  dark?: boolean;
  hilight?: boolean;
  loading?: boolean;
}

const NormalButton = ({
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
  dark,
  hilight,
}: ButtonProps) => {
  const {theme} = useTheme();
  if (disabled) {
    return (
      <ButtonBorder
        title={title}
        style={styleButton}
        backgroundColor={theme.backgroundItem}
        borderColor={Colors.Isabelline}
      />
    );
  }
  return (
    <TouchableOpacity
      style={[
        styleButton,
        {width: width, height: height, paddingHorizontal: paddingHorizontal},
      ]}
      activeOpacity={0.54}
      onPress={onPress}>
      <TouchableOpacity
        style={{...styles.container, ...style}}
     
        >
        {leftChildren}
         {loading ?  <ActivityIndicator color={Colors.White} /> :  <Text   white={white} style={{fontFamily:Fonts.Regular,fontSize:responsiveFontSize(1.8),lineHeight:responsiveFontSize(2.5),}}>
        {title}
        </Text>  }
       
        {children}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default NormalButton;

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
