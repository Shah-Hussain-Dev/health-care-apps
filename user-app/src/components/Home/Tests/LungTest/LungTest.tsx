import {useNavigation} from '@react-navigation/native';
import {LOTTIE} from 'assets/lottifies';
import axios from 'axios';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {CustomText} from 'components/Text/CustomText';
import {Colors} from 'configs';
import { ADD_LUNG_SCORE } from 'configs/Const';
import Fonts from 'configs/Fonts';
import { ThemeProp, useTheme } from 'configs/theme/ThemeProvider';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import useCustomHeader from 'hooks/useCustomHeader';
import {IMAGE} from 'images/Image';
import LottieView from 'lottie-react-native';
import {StackNavigation} from 'navigation';
import React, {useEffect, useState} from 'react';
import {
  Alert,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {PanGestureHandler} from 'react-native-gesture-handler';
import {ArrowRightIcon} from 'react-native-heroicons/solid';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Toast from 'react-native-toast-message';
import { apiCallWithHeader } from 'utils/api/apiCall';
import { getToastConfig, showNotification } from 'utils/toastNotification/notifications';

const LungTestTimer = () => {
  useCustomHeader('Lung Test');
  const bigCircleRotation = useSharedValue(0);
  const smallCircleRotation = useSharedValue(0);
  const {navigate, setOptions} = useNavigation<StackNavigation>();
  const totalRounds = useSharedValue(0);
  const isRotating = useSharedValue(false);
  const {theme} = useTheme();
  const [dummyState, setDummyState] = useState(0);
  const [submmiting, setSubmitting] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [completedRounds, setCompletedRounds] = useState(0);
  const progress = useSharedValue(0);
  const styles = createStyles(theme);
const incrementRounds = async () => {
  if (totalRounds.value >= 20) {
    // Prevent further spins
    isRotating.value = false;
    bigCircleRotation.value = 0;
    smallCircleRotation.value = 0;
     await addLungScore(totalRounds.value);
    return;
  }
  totalRounds.value += 1;
  setCompletedRounds(prev => prev + 1);
  progress.value = (totalRounds.value / 20) * 100;
  setDummyState(Math.random());
  if (totalRounds.value === 20) {
    await addLungScore(totalRounds.value);
    isRotating.value = false;
    bigCircleRotation.value = 0;
    smallCircleRotation.value = 0;
    totalRounds.value = 0;
    progress.value = 0;
    setIsStarted(false);
    setCompletedRounds(0);
  }
};
  // const incrementRounds = async () => {
  //   totalRounds.value += 1;
  //   progress.value = (totalRounds.value / 20) * 100;
  //   setDummyState(Math.random()); // Trigger re-render

  //   if (totalRounds.value >= 20) {
  //     // Navigate directly to LungTestResult when totalRounds reaches 20
  //     await addLungScore(totalRounds.value - 1);
  //     // Stop the rotation
  //     isRotating.value = false;
  //     bigCircleRotation.value = 0;
  //     smallCircleRotation.value = 0;
  //     totalRounds.value = 0;
  //     progress.value = 0;
  //     setIsStarted(false);
  //   }
  // };

  const startRotation = () => {
    isRotating.value = true;
    setIsStarted(true);
    totalRounds.value = 0;
    setCompletedRounds(0); // Start from 0
    progress.value = 0;
    bigCircleRotation.value = withRepeat(
      withSequence(
        withTiming(360, {duration: 5000, easing: Easing.linear}),
        withTiming(0, {duration: 0}),
      ),
      -1,
    );

    smallCircleRotation.value = withRepeat(
      withSequence(
        withTiming(360, {duration: 5000, easing: Easing.linear}, () => {
          runOnJS(incrementRounds)();
        }),
        withTiming(0, {duration: 0}),
      ),
      -1,
    );
  };

  const addLungScore = async (score: number) => {
    setSubmitting(true);
    // Stop the animation (redundant, but safe)
    isRotating.value = false;
    bigCircleRotation.value = 0;
    smallCircleRotation.value = 0;
    try {
      const res = await apiCallWithHeader("lung-test", 'POST', {
        score: score,
      });

      if (!res?.status) {
        showNotification('error', 'Error', 'Failed to add score');
        return;
      }
      if (res?.status) {
        showNotification('success', 'Success', 'Score added successfully');
        const data = res.data;
        setIsStarted(false);
        totalRounds.value = 0;
        progress.value = 0;
        setCompletedRounds(0);
        navigate('LungTestResult', { result: score, data: data });
      }
    } catch (error) {
      showNotification('error', 'Error', 'Error adding lung score');
      console.error('Error adding lung score:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTestResult = async () => {
    // Stop the animation immediately
    isRotating.value = false;
    bigCircleRotation.value = 0;
    smallCircleRotation.value = 0;

    if (completedRounds < 2) {
      Alert.alert('No worries!', 'You can do better. Lets try again!', [
        { text: 'OK', onPress: () => console.log('OK Pressed') },
      ]);
      setIsStarted(false);
      totalRounds.value = 0;
      progress.value = 0;
      setCompletedRounds(0);
      return;
    } else {
      await addLungScore(completedRounds);
    }
  };

   const toastConfig = getToastConfig();

  useEffect(() => {
    if (isStarted) {
      const interval = setInterval(() => {}, 1000);

      return () => clearInterval(interval);
    }
  }, [isStarted, totalRounds.value]);

  const animatedBigCircleStyle = useAnimatedStyle(() => {
    return {
      transform: [{rotate: `${bigCircleRotation.value}deg`}],
    };
  });

  const animatedSmallCircleStyle = useAnimatedStyle(() => {
    const circleRadius = 105; // Adjust as needed
    const smallCircleRadius = 7; // Adjust as needed

    const smallCircleRotationValue =
      (smallCircleRotation.value * Math.PI) / 180;

    const translateX = -circleRadius * Math.sin(smallCircleRotationValue);
    const translateY = circleRadius * Math.cos(smallCircleRotationValue);

    return {
      transform: [{translateX}, {translateY}],
    };
  });
  const animatedProgressBarStyle = useAnimatedStyle(() => {
    return {
      width: `${(completedRounds / 20) * 100}%`, // Map progress to 20 spins
    };
  });

  const renderRulerTicks = () => {
    const ticks = [];
    for (let i = 0; i <= 20; i += 1) {
      const isHighlight = [0, 5, 10, 15, 20].includes(i);
      ticks.push(
        <View key={i} style={[styles.tick]}>
          <View className="h-4 w-[2px] absolute top-1" style={{backgroundColor:theme.glassBackground}}/>
          {isHighlight && (
            <View className="items-center justify-center  h-8 w-8 ">
              <Text style={styles.highlightText}>{i}</Text>
            </View>
          )}
        </View>,
      );
    }
    return ticks;
  };
  return (
    <ImageBackground
      style={styles.container}
      source={theme.bg_img}
      blurRadius={10}
      resizeMode="cover">
    <StatusBar barStyle={'light-content'} backgroundColor={"transparent"}/>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'star',
          justifyContent: 'flex-start',
          width: '100%',
          paddingTop:responsiveHeight(3),
        }}>
        <ButtonIconHeader
          title={'Lung Test'}
          marginLeft={20}
          titleColor={Colors.White}
          backgroundColor="transparent"
          borderColor={Colors.White}
          tintColor={Colors.White}
        />
      </View>

      <View className="px-3" style={{marginTop: responsiveHeight(4)}}>
        <CustomText
             fontWeight='semibold'
          className="text-green-500  uppercase  text-center "
          style={{fontSize: responsiveFontSize(3)}}>
          Test Your Lungs
        </CustomText>
        <CustomText
          className="text-center  text-white px-5 mb-4"
          fontWeight='semibold'
          style={{marginTop: responsiveHeight(3),}}>
          Hold your breath for the red ball to spin and count the number of
          spins
        </CustomText>
      </View>
      <PanGestureHandler>
        <Animated.View style={styles.bigCircle}>
          <Animated.View
            style={[styles.smallCircle, animatedSmallCircleStyle]}
          />
          {isStarted ? (
            <>
              <LottieView
                source={LOTTIE.lungs}
                autoPlay
                loop
                style={{
                  width: responsiveWidth(50),
                  height: responsiveHeight(30),
                  marginBottom: 20,
                }}
              />
              <View style={styles.totalRounds}>
                <Text style={styles.totalRoundsText}>{completedRounds}</Text>
              </View>
            </>
          ) : null}
        </Animated.View>
      </PanGestureHandler>
      <View style={styles.progressBarContainer}>
        <Animated.View style={[styles.progressBar, animatedProgressBarStyle]} />
      </View>
      <View className=" items-center ">
        <View style={styles.ruler} className="">
          {renderRulerTicks()}
        </View>
      </View>
      <View style={styles.mainContainer}>
        <View className="flex-row justify-center items-center  mt-4">
          {!isStarted ? (
            <>
              <View className="flex-row  items-center gap-x-2 mr-2">
                <CustomText style={styles.headings}>Deep Inhale</CustomText>
                <ArrowRightIcon size={20} color={theme.headingText} />
              </View>
              <View className="flex-row  items-center gap-x-2 mr-2">
                <CustomText style={styles.headings}>Hold Breathe</CustomText>
                <ArrowRightIcon size={20} color={theme.headingText} />
              </View>
              <View className="flex-row  items-center gap-x-2 ">
                <CustomText style={styles.headings}>Start</CustomText>
              </View>
            </>
          ) : (
            <View className="flex-row  items-center">
              <CustomText style={styles.headings}>Press Stop to See Result </CustomText>
            </View>
          )}
        </View>
        <View style={styles.buttonContainer}>
          {!isStarted ? (
            <ButtonLinear
              onPress={startRotation}
              white
              title="Start"
              colors={[Colors.primary, Colors.BlueCrayola]}
              style={styles.button}
            />
          ) : (
            <TouchableOpacity
              style={styles.stopButton}
              disabled={submmiting}
              activeOpacity={0.8}
              onPress={handleTestResult}

              >
              <CustomText className={Colors.White}>
                {submmiting ? 'Submitting...' : 'Stop'}
              </CustomText>
            </TouchableOpacity>
          )}
        </View>
      </View>
             <Toast config={toastConfig} position="top" />
    </ImageBackground>
  );
};

const createStyles =(theme:ThemeProp)=> 
StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.bDazzledBlue,
  },
  headings: {
    fontSize: responsiveFontSize(2),
    color: theme.headingText,
    fontFamily:Fonts.SemiBold
  },
  highlightText: {
    fontWeight: 'bold',
    color: theme.headingText,
    textAlign: 'center',
    width: '100%',
    marginTop: 15,
  },
  ruler: {
    flexDirection: 'row',
    // height: 50,

    width: responsiveWidth(90),
  },
  tick: {
    flex: 1,
    height: 40,

    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  highlightTick: {
    height: 40,
  },
  progressBarContainer: {
    width: responsiveWidth(90),
    height: 10,
    backgroundColor: theme.glassBackground,
    borderRadius: 10,
    marginTop: responsiveHeight(10),
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.Malachite,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    // borderTopRightRadius: 10,
  },
  bigCircle: {
    position: 'relative',
    width: responsiveWidth(50),
    height: responsiveWidth(50),
    borderRadius: responsiveWidth(30),
    borderWidth: 4,
    borderColor: theme.glassBackground,
    backgroundColor: theme.glassBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: responsiveHeight(4),
    
  },
  buttonContainer: {
    // marginTop: responsiveHeight(5),
  },
  smallCircle: {
    position: 'absolute',
    width: responsiveWidth(6),
    height: responsiveWidth(6),
    borderRadius: responsiveWidth(5),
    backgroundColor: Colors.Malachite,
    borderWidth: 3,
    borderColor: theme.glassBackground,
    shadowColor: Colors.Malachite,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,

  },
  mainContainer: {
    alignItems: 'center',
    position: 'absolute',
    bottom: responsiveHeight(3),
  },
  totalRounds: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: Colors.lightPrimary,
    height: 50,
    width: 50,
    bottom: 5,
    borderRadius: 100,
  },
  totalRoundsText: {
    fontSize: responsiveFontSize(3),
    color: theme.headingText,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 20,
    borderRadius: 7,
    elevation: 3,
    width: responsiveWidth(90),
    alignItems: 'center',
    height: responsiveHeight(7)
  },
  stopButton: {
    marginTop: 20,
    paddingVertical: 15,
    backgroundColor: Colors.RedNeonFuchsiaOpacity,
    borderRadius: 7,
    width: responsiveWidth(90),
    alignItems: 'center',
    height: responsiveHeight(7)
  },
});

export default LungTestTimer;
