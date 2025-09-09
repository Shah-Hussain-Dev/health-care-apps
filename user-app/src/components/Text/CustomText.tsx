import { Colors } from 'configs';
import React from 'react';
import { Text as RNText, TextStyle } from 'react-native';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

// Define types for custom text props
type TextVariant = 'heading' | 'para' | 'normal' | 'small';

interface TextProps {
  style?: TextStyle;
  children: React.ReactNode;
  color?: string;
  textAlign?: string;
  numberOfLines?: number;
  className?: string
  lineHeight?: number;
  onPress?: () => void;
  variant?: TextVariant;
  fontWeight?: keyof typeof Fonts;
}

// Variant styles
const headingStyles: TextStyle = {
  fontSize: responsiveFontSize(2.5),
 
};

const paraStyles: TextStyle = {
  fontSize:responsiveFontSize(1.8),
};

const normalStyles: TextStyle = {
  fontSize: responsiveFontSize(2),
};

const smallStyles: TextStyle = {
  fontSize: responsiveFontSize(1.5),
};

// Fonts
const Fonts = {
  regular: 'Poppins-Regular',
  bold: 'Poppins-Bold',
  semibold: 'Poppins-SemiBold',
  extrabold: 'Poppins-ExtraBold',
};

// Text component
export const CustomText: React.FC<TextProps> = ({
  style,
  children,
  color,
  lineHeight,
  variant='normal',
  className,
  textAlign,
  numberOfLines,
  onPress,
  fontWeight = 'regular',
}) => {
  let textStyle: TextStyle = {};
  let fontSize :(undefined | number) = 0;

  switch (variant) {
    case 'heading':
      textStyle = { ...headingStyles };
      fontSize = headingStyles.fontSize;
      break;
    case 'para':
      textStyle = { ...paraStyles };
      fontSize = paraStyles.fontSize;
      break;
    case 'normal':
      textStyle = { ...normalStyles };
      fontSize = normalStyles.fontSize;
      break;
    case 'small':
      textStyle = { ...smallStyles };
      fontSize = smallStyles.fontSize;
      break;
    default:
      textStyle = {};
  }

  const fontFamily = Fonts[fontWeight];

  return (
    <RNText onPress={onPress} numberOfLines={numberOfLines} className={className}
      style={[
        textStyle,
        {
          lineHeight: lineHeight,
          fontFamily,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
};