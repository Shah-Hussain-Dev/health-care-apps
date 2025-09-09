import React, { useEffect } from 'react';
import { Pressable, Image, View } from 'react-native';
import { responsiveWidth, responsiveHeight } from 'react-native-responsive-dimensions';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, Easing } from 'react-native-reanimated';
import { IMAGE } from 'images/Image';
import { Colors } from 'configs';
import { TouchableOpacity } from 'react-native';
type Props={
    onPress:()=>void;
}
const PulseAnimation = ({onPress}:Props) => {
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    // Start the pulse animation
    pulseScale.value = withRepeat(
      withTiming(2, {
        duration: 1500,
        easing: Easing.out(Easing.ease),
      }),
      -1, // Repeat indefinitely
    //   true // Reverse the animation
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: 1 - (pulseScale.value - 1) / 1, // Reduce opacity as it scales
  }));

  return (
    <View    style={{ position: 'relative', alignItems: 'center', justifyContent: 'center' }}>
      {/* Pulse effect */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            backgroundColor: Colors.primary,
            width: responsiveWidth(12),
            height: responsiveWidth(12),
            borderRadius: responsiveWidth(15),
            zIndex: 1,
          },
          pulseStyle,
        ]}
      />

      {/* Main pressable component */}
      <Pressable
      onPress={onPress}
        className="items-center justify-center"
        style={{
          zIndex: 999,
        }}
      >
        <Image
          source={IMAGE.atm_five}
          style={{
            width: responsiveWidth(20),
            height: responsiveWidth(20),
            resizeMode: 'contain',
            marginBottom: responsiveHeight(4),
          }}
        />
      </Pressable>
    </View>
  );
};

export default PulseAnimation;
