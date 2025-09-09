// components/CustomButton.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, StyleProp, ViewStyle, TextStyle, View } from 'react-native';

type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'danger' 
  | 'warning' 
  | 'info' 
  | 'light' 
  | 'dark'
  | 'custom';

type ButtonSize = 'small' | 'medium' | 'large';
type ButtonType = 'filled' | 'outlined';
type IconPosition = 'left' | 'right';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: ButtonType;
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  borderRadius?: number;
  icon?: React.ReactNode;
  iconPosition?: IconPosition;
  customColor?: {
    backgroundColor?: string;
    textColor?: string;
    borderColor?: string;
  };
}

const CustomButton: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'medium', 
  type = 'filled', 
  title, 
  onPress, 
  style, 
  textStyle,
  borderRadius = 4,
  icon,
  iconPosition = 'left',
  customColor,
}) => {
  const buttonStyles = [
    styles.button, 
    styles[size], 
    { borderRadius },
    type === 'filled' ? styles[variant] : styles.outlined,
    type === 'outlined' && styles[`${variant}Outlined`],
    variant === 'custom' && customColor && { backgroundColor: customColor.backgroundColor, borderColor: customColor.borderColor },
    style
  ];

  const textStyles = [
    styles.buttonText, 
    type === 'outlined' ? styles[`${variant}OutlinedText`] : styles[`${variant}Text`], 
    variant === 'custom' && customColor && { color: customColor.textColor },
    textStyle
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
    >
      <View style={styles.content}>
        {icon && iconPosition === 'left' && <View style={styles.icon}>{icon}</View>}
        <Text style={textStyles}>
          {title}
        </Text>
        {icon && iconPosition === 'right' && <View style={styles.icon}>{icon}</View>}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    paddingVertical: 10,
    paddingHorizontal: 20,
    margin: 5,
  },
  buttonText: {
    fontSize: 16,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginHorizontal: 5,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
  },
  primary: {
    backgroundColor: '#007bff',
  },
  secondary: {
    backgroundColor: '#6c757d',
  },
  success: {
    backgroundColor: '#28a745',
  },
  danger: {
    backgroundColor: '#dc3545',
  },
  warning: {
    backgroundColor: '#ffc107',
  },
  info: {
    backgroundColor: '#17a2b8',
  },
  light: {
    backgroundColor: '#f8f9fa',
    color: '#000',
  },
  dark: {
    backgroundColor: '#343a40',
  },
  primaryOutlined: {
    borderColor: '#007bff',
  },
  secondaryOutlined: {
    borderColor: '#6c757d',
  },
  successOutlined: {
    borderColor: '#28a745',
  },
  dangerOutlined: {
    borderColor: '#dc3545',
  },
  warningOutlined: {
    borderColor: '#ffc107',
  },
  infoOutlined: {
    borderColor: '#17a2b8',
  },
  lightOutlined: {
    borderColor: '#f8f9fa',
  },
  darkOutlined: {
    borderColor: '#343a40',
  },
  small: {
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  medium: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  large: {
    paddingVertical: 15,
    paddingHorizontal: 30,
  },
  primaryText: { color: '#fff' },
  secondaryText: { color: '#fff' },
  successText: { color: '#fff' },
  dangerText: { color: '#fff' },
  warningText: { color: '#212529' },
  infoText: { color: '#fff' },
  lightText: { color: '#000' },
  darkText: { color: '#fff' },
  primaryOutlinedText: { color: '#007bff' },
  secondaryOutlinedText: { color: '#6c757d' },
  successOutlinedText: { color: '#28a745' },
  dangerOutlinedText: { color: '#dc3545' },
  warningOutlinedText: { color: '#ffc107' },
  infoOutlinedText: { color: '#17a2b8' },
  lightOutlinedText: { color: '#f8f9fa' },
  darkOutlinedText: { color: '#343a40' },
});

export default CustomButton;
