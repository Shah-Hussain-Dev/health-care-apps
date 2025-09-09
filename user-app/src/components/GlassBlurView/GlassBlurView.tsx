import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {BlurView} from '@react-native-community/blur';

type GlassBlurViewProps = {
  children: React.ReactNode;
  blurType?: 'light' | 'dark' | 'extraLight' | 'extraDark' | 'regular' | 'prominent';
  blurAmount?: number;
  style?: ViewStyle;
  borderRadius?: number;
  tintColor?: string; // optional fallback color like rgba
};

const GlassBlurView: React.FC<GlassBlurViewProps> = ({
  children,
  blurType = 'light',
  blurAmount = 20,
  style,
  borderRadius = 15,
  tintColor = 'rgba(255,255,255,0.1)',
}) => {
  return (
    <View style={[styles.container, {borderRadius, backgroundColor: tintColor}, style]}>
      <BlurView
        style={[StyleSheet.absoluteFill, {borderRadius}]}
        blurType={blurType}
        blurAmount={blurAmount}
        reducedTransparencyFallbackColor={tintColor}
      />
      <View style={{zIndex: 1}}>{children}</View>
    </View>
  );
};

export default GlassBlurView;

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'relative',
  },
});
