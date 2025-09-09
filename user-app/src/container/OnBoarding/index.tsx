import { useNavigation } from '@react-navigation/native';
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import Fonts from 'configs/Fonts';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { StackNavigation } from 'navigation';
import React, { useEffect } from 'react';
import {
  Dimensions,
  ImageBackground,
  PixelRatio,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View
} from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { getItem, setItem } from 'utils/localStorage/asynStorage';
import scale from 'utils/scale';
import { Slides } from './Slides';
import { onboardingData } from './data';
const {width, height} = Dimensions.get('window');

const fontScale = PixelRatio.getFontScale();
const getFontSize = size => size / fontScale;

const OnBoarding = () => {
  const {navigate} = useNavigation<StackNavigation>();
  const {theme, toggleTheme, isDarkMode} = useTheme();
  const SendOnLogin =async () => {
    await setItem('onboarded', '1');
    navigate("Login");
  };
  useEffect(()=>{
    const checkOnboarding = async()=>{
      try {
        const userOnboarding = await getItem('onboarded');

      } catch (error) {

      }
    }
    checkOnboarding();
  },[])
  const doneButton = ({...props}) => {
    return (
      <Pressable {...props} style={styles.doneBtn} >
        <Text style={styles.dontText}>Done</Text>
      </Pressable>
    );
  };
  const skipButton = ({...props}) => {
    return (
      <Pressable {...props} style={styles.skipBtn}>
        <CustomText style={styles.skipText}>Skip</CustomText>
      </Pressable>
    );
  };
  const nextButton = ({...props}) => {
    return (
      <Pressable {...props} style={styles.doneBtn}>
        <Text style={styles.dontText}>Next </Text>
      </Pressable>
    );
  };
  const Dots = ({selected}) => {
    let backgroundColor;

    backgroundColor = selected ? Colors.primary : theme.glassBackground;

    return (
        <View >
          <View 
            style={{
                width:20,
                height: 6,
                marginHorizontal: 3,
                borderRadius: 12,
                backgroundColor,
                marginBottom:responsiveHeight(24)
               
            }}
        />
        </View>
    );
}

  return (
    <ImageBackground 
 source={isDarkMode ? BACKGROUND_IMAGE.bg_dark_1 : BACKGROUND_IMAGE.bg_light}
 style={{ flex: 1 }}
 blurRadius={10}
 className='pt-6'>
    <View style={styles.container} >
        <StatusBar
      backgroundColor={'transparent'}
      barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      translucent={true}
    />
       
      <Onboarding
        onSkip={SendOnLogin}
        onDone={SendOnLogin}
        bottomBarHighlight={false}
        DoneButtonComponent={doneButton}
        SkipButtonComponent={skipButton}
        NextButtonComponent={nextButton}
        subTitleStyles={{fontSize: 0}}
        titleStyles={{fontSize: 0}}
        DotComponent={Dots}
        pages={[
          {
           
            image: (
              <View style={{marginBottom:responsiveHeight(5)}}>
                <Slides item={onboardingData[0]} />
              </View>
            ),
            title: '',
            subtitle: '',
            backgroundColor:'transparent',
          },
          {
           
            image: (
              <View style={{marginBottom:responsiveHeight(10)}}>
                <Slides item={onboardingData[1]} />
              </View>
            ),
            title: '',
            subtitle: '',
            backgroundColor:'transparent',
          },
          {
            
            image: (
              <View style={{marginBottom:responsiveHeight(10)}}>
                <Slides item={onboardingData[2]} />
              </View>
            ),
            title: '',
            subtitle: '',
            backgroundColor:'transparent',
          },
          // {
            
          //   image: (
          //     <View style={{marginBottom:responsiveHeight(10)}}>
          //       <Slides item={onboardingData[3]} />
          //     </View>
          //   ),
          //   title: '',
          //   subtitle: '',
          //   backgroundColor:'transparent',
          // },
        ]}
      />
    </View>
      </ImageBackground>
  );
};

export default OnBoarding;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
  onboardImage: {
    height: height / 2.5,
    width: width,
  },
  sliderContainer: {
    width: width - 20,
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: Colors.primary,
    fontSize: getFontSize(26),
    fontFamily: Fonts.SemiBold,
    letterSpacing: 1,
    textAlign: 'center',
  },
  desc: {
    color: 'gray',
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 20,
    fontFamily: 'Poppins-Regular',
  },
  descContainer: {
    paddingHorizontal: 6,
  },
  doneBtn: {
    borderRadius:100,
    backgroundColor: Colors.primary,
    elevation: 4,
    height:responsiveHeight(6),
    width:responsiveWidth(33),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsiveHeight(5),
    marginRight:20,

  },
  skipBtn: {
    paddingHorizontal: 15,
    paddingVertical:10,
    borderTopRightRadius: 100,
    borderBottomRightRadius: 100,
    height: scale(50),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsiveHeight(5),
    marginLeft: 10,
  },
  dontText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    fontFamily:Fonts.Regular,
    // lineHeight:responsiveFontSize(2),
    letterSpacing:1,
  },
  skipText: {
    color: Colors.primary,
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    letterSpacing:1,
    fontFamily:Fonts.Regular,
    // lineHeight:responsiveFontSize(2)
  },
});