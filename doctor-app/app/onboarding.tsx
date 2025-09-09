import { CAROUSEL_IMAGES } from '@/assets';
import useOrientation from '@/hooks/useOrientation';
import customStyles, { COLORS } from '@/styles/styles';
import { saveOnboarding } from '@/utils/storage';
import { isTablet } from '@/utils/utils';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ArrowRight } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const slides = [
  {
    id: 1,
    image: CAROUSEL_IMAGES.onboardingOne,
    titleComp: <Text style={customStyles.title}>Welcome to <Text style={{ color: COLORS.primary }}>Yolo Health</Text> Doctor App</Text>,
    description: 'Video consult, view vitals, and manage appointments all in one place',
  },
  {
    id: 2,
    image: CAROUSEL_IMAGES.onboardingTwo,
    titleComp: <Text style={customStyles.title}>Secure<Text style={{ color: COLORS.primary }}> Video Calls</Text></Text>,
    description: 'Consult your patients anytime, anywhere with high-quality secure video calls.',
  },
  {
    id: 3,
    image: CAROUSEL_IMAGES.onboardingThree,
    titleComp: <Text style={customStyles.title}>Manage Your<Text style={{ color: COLORS.primary }}> Appointments</Text></Text>,
    description: 'Easily view upcoming appointments and patient history in one tap',
  },
  {
    id: 4,
    image: CAROUSEL_IMAGES.onboardingFour,
    titleComp: <Text style={customStyles.title}>Monitor Patient <Text style={{ color: COLORS.primary }}> Vitals</Text></Text>,
    description: 'See live vitals and prescribe accurately during consultations',
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const orientation = useOrientation();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({ x: nextIndex * screenWidth, animated: true });
    } else {
      saveOnboarding(1);
      router.replace('/login');
    }
  };

  const handleSkip = () => {
    saveOnboarding(1);
    router.replace('/login');
  };

  const handleScroll = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" style="dark" />

     <View style={styles.header}>
  <TouchableOpacity
    onPress={handleSkip}
    style={styles.skipButton}
  >
    <Text style={styles.skipText}>Skip</Text>
  </TouchableOpacity>
</View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {slides.map((slide) => (
          <View key={slide.id} style={{ width: screenWidth, flex: 1 }}>
            <ImageBackground
              resizeMode={orientation === 'portrait' ? 'cover' : 'contain'}
              source={slide.image}
              style={{
                flex: orientation === 'portrait' ? 0.7 : 1,
                justifyContent: 'center',
                alignItems: 'center',
                width: screenWidth,
                height:responsiveHeight(70)
              }}
            />
            <View style={[styles.textContainer, { bottom: orientation === 'landscape' ? responsiveHeight(4) : responsiveHeight(7) }]}>
              {slide.titleComp}
              <Text style={styles.description}>{slide.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === currentIndex ? '#00AEEF' : '#B0C4DE',
                width: index === currentIndex ? responsiveWidth(4) : responsiveWidth(2),
              },
            ]}
          />
        ))}
      </View>

      <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
        <ArrowRight color="#fff" size={responsiveFontSize(2.5)} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    position: 'absolute',
  top: responsiveHeight(3),
  right: responsiveHeight(3),
  zIndex: 999,
  },
  skipButton: {
  borderWidth: 1,
  paddingVertical: responsiveHeight(1),  // fixed to height
  paddingHorizontal: responsiveHeight(2.5), // fixed to height
  borderRadius: responsiveHeight(3), // stays round
  borderColor: COLORS.primary,
  marginTop: isTablet ? responsiveHeight(0.1) : responsiveHeight(2),
},
  skipText: {
    fontSize: responsiveFontSize(1.5),
    fontWeight: '600',
    color: COLORS.primary,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(6),
    position: 'absolute',
    left: 0,
    right: 0,
  },
  description: {
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    color: '#555',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: responsiveHeight(4),
    gap: responsiveWidth(1.5),
  },
  dot: {
    height: responsiveHeight(1),
    borderRadius: responsiveHeight(1),
  },
  nextButton: {
    position: 'absolute',
    bottom: responsiveHeight(3),
    right: responsiveHeight(3),
    backgroundColor: '#00AEEF',
    padding: responsiveHeight(1.8),
    borderRadius: responsiveHeight(5),
    elevation: 3,
  },
});
