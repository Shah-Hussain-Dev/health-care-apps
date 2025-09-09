import React, { Dispatch, SetStateAction, memo } from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity, PixelRatio } from 'react-native';
import Text from 'elements/Text';
import TextInput from 'elements/TextInput';
import { Colors } from 'configs';
import { themes, useTheme } from 'configs/ChangeTheme';
import { Image } from 'react-native-svg';
import { IMAGE } from 'images/Image';

interface InputAppProps {
  value: string;
  onChangeText?: (text: string) => void | Dispatch<SetStateAction<string>>;
  placeholder?: string;
  isShowIcon?: boolean;
  icon?: any;
  secureTextEntry?: boolean;
  style?: ViewStyle;
  styleView?: ViewStyle;
  title: string;
  colorTitle?: string;
  borderColor?: string;
  iconPress?: () => void;
  autoFocus?: boolean;
  isShowIconLeft?: boolean;
  iconLeft?: any;
  source: string,
  iconPressLeft?: () => void;
  marginTop?: number;
  multiline?: boolean;
  keyboardType: string;
  editable?: boolean;
  onPress?: () => void;
  styleInput?: ViewStyle;
}

const fontScale = PixelRatio.getFontScale();
const getFontSize = size => size / fontScale;

const InputApp = memo(
  ({
    value,
    placeholder,
    onChangeText,
    isShowIcon,
    icon,
    secureTextEntry,
    styleView,
    title,
    colorTitle,
    borderColor,
    iconPress,
    autoFocus,
    source,
    isShowIconLeft,
    iconLeft,
    iconPressLeft,
    marginTop,
    keyboardType,
    multiline,
    editable = true,
    onPress,
    styleInput,
  }: InputAppProps) => {
    const { theme } = useTheme();
    return (
      <TouchableOpacity
        style={[
          styleView,
          { marginTop: marginTop, borderColor: theme.borderColor },
        ]}
        onPress={onPress}
        disabled={!onPress}
        activeOpacity={0.7}>

        <Text type="H6" semiBold color={colorTitle}>
          {title}
        </Text>

        <View style={styles.container}>
          <TouchableOpacity style={styles.countryCode} >

            <Text style={styles.text}> 🇮🇳 </Text >
            <Text style={styles.text}>+91</Text >
          </TouchableOpacity>
          <TextInput
            {...{
              value,
              placeholder,
              onChangeText,
              isShowIcon,
              icon,
              styles,
              secureTextEntry,
              borderColor,
              iconPress,
              autoFocus,
              keyboardType,
              isShowIconLeft,
              iconLeft,
              iconPressLeft,
              multiline,
              editable,
            }}

            style={{
              flex: 1, borderRadius: 4, borderWidth: 0, paddingHorizontal: 0, padding: 0,
              backgroundColor: "#fff",
            }}
          />
        </View>

      </TouchableOpacity>
    );
  },
);

export default InputApp;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: "#dedede",
    borderWidth: 1,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    borderRadius: 4,
    marginVertical: 10
  },
  countryCode: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
  },
  text: {
    color: '#000',
    fontWeight: 'bold',
    // fontSize: getFontSize(15),
    marginBottom: 2
  }
});
