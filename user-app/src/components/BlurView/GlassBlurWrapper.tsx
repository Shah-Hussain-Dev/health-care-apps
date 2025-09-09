// GlassBlurWrapper.tsx
import React, { ReactNode } from 'react';
import {
  StyleSheet,
  View,
  Platform,
  ViewStyle,
  useColorScheme,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';

interface GlassBlurWrapperProps {
  children: ReactNode;
  blurType?: 'light' | 'dark' | 'extraLight' | 'regular' | 'prominent';
  blurAmount?: number;
  borderRadius?: number;
  style?: ViewStyle | ViewStyle[];
}

const GlassBlurWrapper: React.FC<GlassBlurWrapperProps> = ({
  children,
  blurType,
  blurAmount = 20,
  borderRadius = 16,
  style,
}) => {
  const colorScheme = useColorScheme();

  // Default blurType based on theme
  const effectiveBlurType =
    blurType || (colorScheme === 'dark' ? 'dark' : 'light');

  // Shadow color based on theme
  const shadowColor = colorScheme === 'dark' ? '#000' : '#4B5563';

  return (
    <View
      style={[
        styles.shadowContainer,
        {
          borderRadius,
          shadowColor,
        },
        style,
      ]}
    >
      <View style={[styles.innerContainer, { borderRadius }]}>
        {/* Blur background */}
        <View
          style={[
            StyleSheet.absoluteFill,
            { borderRadius, overflow: 'hidden' },
          ]}
        >
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType={effectiveBlurType}
            blurAmount={blurAmount}
            reducedTransparencyFallbackColor={
              colorScheme === 'dark'
                ? 'rgba(0,0,0,0.4)'
                : 'rgba(255,255,255,0.25)'
            }
          />
        </View>

        {/* Foreground content (no shadow) */}
        <View style={[styles.content, { borderRadius }]}>{children}</View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shadowContainer: {
    // ✅ Shadow only on the outer card
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  innerContainer: {
    overflow: 'hidden',
  },
  content: {
    flex: 1,
  },
});

export default GlassBlurWrapper;
