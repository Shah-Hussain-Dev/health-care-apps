import React, { memo } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient);

interface ShimmerLoaderProps {
  direction?: 'row' | 'column';
  item?: number;
  styles?: ViewStyle;
}

const ShimmerLoader: React.FC<ShimmerLoaderProps> = ({
  direction = 'row',
  item = 5,
  styles,
}) => {
  const shimmerItems = Array.from({ length: item });

  return (
    <View style={[defaultStyles.container, { flexDirection: direction }]}>
      {shimmerItems.map((_, index) => (
        <ShimmerPlaceHolder key={index} style={styles} />
      ))}
    </View>
  );
};

const defaultStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap:10
  },
});

export default memo(ShimmerLoader);
