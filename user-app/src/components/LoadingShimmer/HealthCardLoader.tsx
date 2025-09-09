import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from 'configs';
import {useTheme} from 'configs/theme/ThemeProvider';

const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient);

const HealthCardLoader = () => {
  const {theme} = useTheme();
  return (
    <View style={styles.container}>
      {/* Top Circular Icon */}
      <ShimmerPlaceHolder style={styles.topCircle} />

      {/* Card Content */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.glassBackground,
            borderWidth: 1,
            borderColor: theme.borderTransparent,
          },
        ]}>
        <ShimmerPlaceHolder style={styles.label} />
        <ShimmerPlaceHolder style={styles.bmiValue} />
        <ShimmerPlaceHolder style={styles.status} />
        <ShimmerPlaceHolder style={styles.timestamp} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 10,
    // borderWidth:1,
    // borderColor:'red'
  },
  topCircle: {
    width: responsiveWidth(20),
    height: responsiveWidth(20),
    borderRadius: responsiveWidth(20),
    backgroundColor: Colors.Orange,
    zIndex: 2,
    marginBottom: -responsiveHeight(6),
  },
  card: {
    width: responsiveWidth(50),
    borderRadius: 15,
    alignItems: 'center',
    paddingTop: responsiveHeight(4),
    paddingBottom: responsiveHeight(3),
    marginTop: responsiveHeight(3),
    paddingHorizontal: 10,
  },
  label: {
    width: '30%',
    height: 14,
    borderRadius: 8,
    marginBottom: 10,
    marginTop: 15,
  },
  bmiValue: {
    width: '60%',
    height: 20,
    borderRadius: 10,
    marginTop: 5,
    marginBottom: 15,
  },
  status: {
    width: '50%',
    height: 16,
    borderRadius: 8,
    marginBottom: 10,
  },
  timestamp: {
    width: '80%',
    height: 12,
    borderRadius: 6,
  },
});

export default HealthCardLoader;
