import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, StyleProp, ViewStyle } from 'react-native';

type ButtonVariant = 'outline' | 'solid';
type ButtonSize = 'small' | 'md' | 'lg';
type IconAlignment = 'left' | 'right';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconAlignment?: IconAlignment;
  style?: StyleProp<ViewStyle>;
  color?: string;
}

const CustomButton: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'solid',
  size = 'md',
  icon,
  iconAlignment = 'left',
  style,
  color = '#007bff',
}) => {
  const backgroundColor = variant === 'solid' ? color : 'transparent';
  const borderColor = color;
  const textColor = variant === 'solid' ? '#fff' : color;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor, borderColor },
        styles[variant],
        styles[size],
        style,
      ]}
      onPress={onPress}
    >
      {icon && iconAlignment === 'left' && (
        <View style={[styles.icon, styles.iconLeft]}>
          {icon}
        </View>
      )}
      <Text style={[
        styles.buttonText,
        { color: textColor },
        styles[size + 'Text']
      ]}>
        {title}
      </Text>
      {icon && iconAlignment === 'right' && (
        <View style={[styles.icon, styles.iconRight]}>
          {icon}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
  },
  solid: {},
  outline: {},
  small: {
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  md: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  lg: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  buttonText: {
    textAlign: 'center',
  },
  smallText: {
    fontSize: 12,
  },
  mdText: {
    fontSize: 14,
  },
  lgText: {
    fontSize: 16,
  },
  icon: {
    marginHorizontal: 5,
  },
  iconLeft: {
    marginRight: 10,
  },
  iconRight: {
    marginLeft: 10,
  },
});

export default CustomButton;
