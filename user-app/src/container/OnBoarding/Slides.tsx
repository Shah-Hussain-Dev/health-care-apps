import { Colors } from 'configs';
import Fonts from 'configs/Fonts';
import { useTheme } from 'configs/theme/ThemeProvider';
import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';
import FastImage from 'react-native-fast-image';
import Animated, { 
  FadeInUp, 
  FadeInDown, 
  SlideInRight,
  interpolate,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { CustomText } from 'components/Text/CustomText';

export const Slides = ({ item, index = 0 }) => {
  const { theme, isDarkMode } = useTheme();
  
  // Animation values
  const scaleValue = useSharedValue(0.8);
  const rotateValue = useSharedValue(0);
  
  React.useEffect(() => {
    scaleValue.value = withSpring(1, { 
      damping: 15, 
      stiffness: 150 
    });
    
    rotateValue.value = withRepeat(
      withSequence(
        withSpring(5, { duration: 2000 }),
        withSpring(-5, { duration: 2000 }),
        withSpring(0, { duration: 2000 })
      ),
      -1,
      true
    );
  }, []);

  const animatedImageStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scaleValue.value },
        { rotate: `${rotateValue.value}deg` }
      ],
    };
  });

  const FeatureBadge = ({ feature, delay }) => (
    <Animated.View 
      entering={SlideInRight.delay(delay).springify()}
      style={[styles.featureBadge, {
        backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
        borderColor: item.iconColor || Colors.primary,
      }]}
    >
      <View style={[styles.featureDot, { backgroundColor: item.iconColor || Colors.primary }]} />
      <CustomText style={[styles.featureText, { 
        color: isDarkMode ? '#fff' : '#333'
      }]}>
        {feature}
      </CustomText>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      {/* Background Gradient Overlay */}
      {/* <LinearGradient
        colors={item.gradient || [Colors.primary + '20', 'transparent']}
        style={styles.gradientOverlay}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      /> */}
      
      <View style={styles.sliderContainer}>
        {/* Enhanced Image Container */}
        <Animated.View 
          entering={FadeInUp.delay(200).springify()}
          style={[styles.imageContainer]}
        >
          {/* Glow Effect */}
          {/* <View style={[styles.glowEffect, {
            backgroundColor: item.iconColor || Colors.primary,
            shadowColor: item.iconColor || Colors.primary,
          }]} /> */}
          
          <FastImage
            source={item.img}
            style={[styles.mainImage, {
              height: item.height || responsiveHeight(40),
              width: item.width || responsiveWidth(80),
            }]}
            resizeMode="contain"
          />
        </Animated.View>

        {/* Content Container */}
        <Animated.View 
          entering={FadeInDown.delay(400).springify()}
          style={styles.contentContainer}
        >
          {/* Title with Enhanced Typography */}
          <CustomText style={[styles.title, {
            color: item.iconColor || Colors.primary,
            textShadowColor: isDarkMode ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.8)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 3,
          }]}>
            {item.title}
          </CustomText>

          {/* Description */}
          <CustomText style={[styles.desc, {
            color: isDarkMode ? '#E0E0E0' : '#666',
          }]}>
            {item.desc}
          </CustomText>

          {/* Feature Badges */}
          {item.features && (
            <View style={styles.featuresContainer}>
              {item.features.map((feature, idx) => (
                <FeatureBadge 
                  key={idx} 
                  feature={feature} 
                  delay={600 + (idx * 100)} 
                />
              ))}
            </View>
          )}
        </Animated.View>

        {/* Decorative Elements */}
        {/* <Animated.View 
          entering={FadeInUp.delay(800).springify()}
          style={[styles.decorativeCircle, {
            backgroundColor: item.iconColor || Colors.primary,
            opacity: 0.1,
          }]}
        />
         */}
        {/* <Animated.View 
          entering={FadeInDown.delay(1000).springify()}
          style={[styles.decorativeCircle2, {
            backgroundColor: item.iconColor || Colors.primary,
            opacity: 0.05,
          }]}
        /> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.3,
  },
  sliderContainer: {
    width: responsiveWidth(100),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: responsiveHeight(2),
    marginTop:responsiveHeight(7)
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
    // marginBottom: responsiveHeight(4),
  },
  glowEffect: {
    position: 'absolute',
    width: responsiveWidth(60),
    height: responsiveWidth(60),
    borderRadius: responsiveWidth(30),
    opacity: 0.2,
    shadowOpacity: 0.3,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
  mainImage: {
    zIndex: 2,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  title: {
    fontSize: responsiveFontSize(2.8),
   
    letterSpacing: 0.5,
    textAlign: 'center',
    marginBottom: responsiveHeight(2),
    lineHeight: responsiveFontSize(3.5),
  },
  desc: {
    fontSize: responsiveFontSize(1.9),
    textAlign: 'center',
    fontFamily: Fonts.Regular || 'Poppins-Regular',
    lineHeight: responsiveFontSize(2.8),
    marginBottom: responsiveHeight(3),
    paddingHorizontal: 5,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: responsiveHeight(1),
  },
  featureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    marginHorizontal: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  featureText: {
    fontSize: responsiveFontSize(1.4),
    fontFamily: Fonts.Medium || 'Poppins-Medium',
    fontWeight: '500',
  },
  decorativeCircle: {
    position: 'absolute',
    top: responsiveHeight(10),
    right: responsiveWidth(10),
    width: responsiveWidth(20),
    height: responsiveWidth(20),
    borderRadius: responsiveWidth(10),
    zIndex: -1,
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: responsiveHeight(15),
    left: responsiveWidth(5),
    width: responsiveWidth(15),
    height: responsiveWidth(15),
    borderRadius: responsiveWidth(7.5),
    zIndex: -1,
  },
});