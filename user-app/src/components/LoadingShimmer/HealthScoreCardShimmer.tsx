import React from 'react';
import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { Colors } from 'configs';
import { useTheme } from 'configs/theme/ThemeProvider';

const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient);

const HealthScoreCardShimmer = () => {
    const {theme} = useTheme();
  return (
    <View style={[styles.card,{backgroundColor:theme.glassBackground}]}>
      {/* Left Content */}
      <View style={styles.leftSection}>
        <ShimmerPlaceHolder style={styles.heading} />
        <ShimmerPlaceHolder style={styles.subheading} />
        <ShimmerPlaceHolder style={styles.timestamp} />
        <ShimmerPlaceHolder style={styles.seeMore} />
      </View>

      {/* Right Circular Score Placeholder */}
      <View style={styles.rightSection}>
        <ShimmerPlaceHolder style={styles.circle} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: responsiveWidth(95),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: Colors.White,
    paddingHorizontal: responsiveHeight(2),
    paddingVertical: responsiveHeight(3),
    marginVertical: 10,
    borderRadius: 15,
    alignSelf: 'center',
    // elevation: 2,
    shadowColor: Colors.Gray,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  leftSection: {
    flex: 1,
    paddingRight: 10,
  },
  heading: {
    width: '70%',
    height: 20,
    borderRadius: 8,
    marginBottom: 10,
  },
  subheading: {
    width: '100%',
    height: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  timestamp: {
    width: '90%',
    height: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  seeMore: {
    width: 80,
    height: 16,
    borderRadius: 8,
  },
  rightSection: {
    width: responsiveWidth(22),
    height: responsiveWidth(22),
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: responsiveWidth(22),
    height: responsiveWidth(22),
    borderRadius: responsiveWidth(20),
  },
});

export default HealthScoreCardShimmer;
