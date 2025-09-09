import React, {memo} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  Image,
  ColorValue,
  ActivityIndicator,
} from 'react-native';
import Text from 'elements/Text';
import {Colors} from 'configs';
import Theme from 'style/Theme';

interface ButtonBorderProps {
  title?: string;
  style?: ViewStyle;
  disabled?:boolean;
  onPress?: () => void;
  borderColor?: ColorValue | string;
  color?: string;
  iconColor?: string;
  iconLeft?: any;
  iconRight?: any;
  backgroundColor?: ColorValue | string;
  height?: number;
  marginBottom?: number;
  white?: boolean;
}

const ButtonBorder = memo((props: ButtonBorderProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.54}
      disabled={props.disabled} 
      style={[
        {
          height: props.height ? props.height : 50,
          borderColor: props.borderColor ? props.borderColor : Colors.Platinum,
          backgroundColor: props.backgroundColor,
          borderWidth: 1,
          borderRadius: 4,
          marginBottom: props.marginBottom,
          ...Theme.flexRowCenter,
        },
        props.style,
      ]}
      onPress={props.onPress}>
      {props.iconLeft == null ? (
        <View />
      ) : (
        <Image
          style={{tintColor: props.iconColor && props.iconColor}}
          source={props.iconLeft}
        />
      )}
      <Text
        white={props.white}
        size={15}
        lineHeight={18}
        marginHorizontal={10}
        color={props.color}>
        {props.title}
      </Text>
      {props.disabled ? (<ActivityIndicator color={Colors.primary} size={20}/>):null}
      {props.iconRight == null ? <></> : <Image source={props.iconLeft} />}
    </TouchableOpacity>
  );
});

export default ButtonBorder;

const styles = StyleSheet.create({
  container: {},
});
