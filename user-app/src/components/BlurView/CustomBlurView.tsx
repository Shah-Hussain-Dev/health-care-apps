import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { BlurView,BlurViewProps  } from '@react-native-community/blur';

interface CustomBlurViewProps  {
  children?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  blurType?:any;
  blurAmount?:number;
  reducedTransparencyFallbackColor?:string;
  overlayColor?:string;
  style?: ViewStyle; // Add this line
}

/**
 * A fully customizable Blur View component.
 * Allows customization of blur effect and additional styling.
 */
const CustomBlurView: React.FC<CustomBlurViewProps> = ({
  children,
  containerStyle,
  blurType = 'light',
  blurAmount = 4,
  reducedTransparencyFallbackColor = 'white',
  overlayColor,
  ...props
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType={blurType}
        blurAmount={blurAmount}
        reducedTransparencyFallbackColor={reducedTransparencyFallbackColor}
        overlayColor={overlayColor}
        {...props}
      />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden', // Ensures the blur effect doesn't extend outside the view
  },
});

export default CustomBlurView;
