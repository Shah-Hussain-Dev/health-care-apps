import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import axios from 'axios';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import KeyboardAvoidingContainer from 'components/KeyboardAvoidingContainer/KeyboardAvoidingContainer';
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import { CHECK_EMAIL_EXIST_API } from 'configs/Const';
import Fonts from 'configs/Fonts';
import { useTheme } from 'configs/theme/ThemeProvider';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import { IMAGE } from 'images/Image';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { StackNavigation } from 'navigation';
import React, { memo, useState } from 'react';
import {
  BackHandler,
  Image,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { EnvelopeIcon } from 'react-native-heroicons/outline';
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import Toast from 'react-native-toast-message';
import { useDispatch } from 'react-redux';
import { setEmailAddress } from 'redux/reducers/registrationSlice';
import scale from 'utils/scale';
import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';
import validationEmail from 'utils/validation/email';
const toastConfig = getToastConfig();
const SignUpBasicDetails = () => {
  const [email, setEmail] = useState<string>('');
  const navigation = useNavigation<StackNavigation>();
  const {navigate} = navigation;
  const {isDarkMode, theme} = useTheme();
  const [isBlurred, setIsBlurred] = useState<boolean>(false);
  const dispatch = useDispatch();
  const handleInputChange = (text: string) => {
    setEmail(text);
  };
  const route = useRoute();

  const currentRouteName: string = route.name;

  useFocusEffect(
    React.useCallback(() => {
      const handleBackButton = () => {
        const currentRoute: string[] = navigation.getState().routeNames;
        if (currentRoute.includes(currentRouteName)) {
          // Custom behavior for the Home screen
          return true;
        } else {
          // Default behavior for other screens
          return false;
        }
      };
      // Add the back button listener only when the Home screen is focused
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackButton,
      );

      // Remove the back button listener when leaving the Home screen
      return () => backHandler.remove();
    }, [navigation]),
  );

  const handleEmailInput = async () => {
    let emailLowerCase = email.toLowerCase();
    let emailValidaion = validationEmail(emailLowerCase);
    try {
      if (!emailLowerCase || emailLowerCase === '') {
        showNotification('error', 'Error', 'Please enter your email.');
      }
      if (emailLowerCase) {
        if (!emailValidaion) {
          showNotification('error', 'Error', 'Invalid email');
        } else {
          const res = await axios.post(CHECK_EMAIL_EXIST_API, {
            email: emailLowerCase,
          });
          const isNumberNotExist = res.data;
          if (!isNumberNotExist.status) {
            showNotification('error', 'Error', isNumberNotExist?.message);
            return;
          } else {
            dispatch(setEmailAddress(emailLowerCase));
            navigate('SignUpPersonalDetails');
          }
        }
      }
    } catch (error) {
      // console.log('Error', error);
      showNotification('error', 'Error', 'Invalid Mobile Number');
    }
  };
  const handleSkip = () => {
    dispatch(setEmailAddress(''));
    navigate('SignUpPersonalDetails');
  };
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  return (
    <ImageBackground
        source={isDarkMode ? BACKGROUND_IMAGE.bg_dark_1 : BACKGROUND_IMAGE.bg_light}
      style={{flex: 1, paddingTop: responsiveHeight(3)}}
      blurRadius={10}>
          <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
      <ScrollView  onScroll={handleScroll} style={styles.container}>
        <KeyboardAvoidingContainer offset={-150}>
          <View style={styles.header}>
            <ButtonIconHeader
              titleColor={theme.headingText}
              backgroundColor="transparent"
              tintColor={theme.headingText}
              borderColor={theme.headingText}
              onPress={() => navigate('SignUp')}
            />
          </View>
          <View style={styles.headingContainer}>
            <CustomText fontWeight='semibold' style={styles.signUpHeading}>
              Looks like {'\n'}you're new here!
            </CustomText>
            <CustomText style={[styles.subHeading, {color: theme.subText}]}>
              Tell us more about you so we can setup your account on the
              YoloHealth.
            </CustomText>
          </View>
          <View style={styles.loginImageContainer}>
            <Image
              source={IMAGE.email_signup}
              style={{
                width: '100%',
                resizeMode: 'contain',
                height: responsiveHeight(30),
              }}
            />
          </View>
          <View style={styles.emailContainer}>
            <CustomText
              style={{
                color: theme.headingText,
                fontSize: responsiveFontSize(2),
              }}>
              Email
            </CustomText>
            <View style={[styles.inputContainer,{backgroundColor:theme.glassBackground,borderWidth:1,borderColor:theme.borderTransparent}]} >
              <EnvelopeIcon
                color={theme.headingText}
                size={responsiveFontSize(3)}
              />
              <TextInput
                value={email}
                onChangeText={handleInputChange}
                placeholder="Email Address"
                style={[styles.input, {color: theme.headingText}]}
                placeholderTextColor={theme.headingText}
              />
            </View>
          </View>
          <View style={{paddingHorizontal: 20}}>
            <ButtonLinear
              white
              colors={[Colors.primary,Colors.BlueCrayola]}
              title={'Next'}
              onPress={handleEmailInput}
              style={{
                marginTop: scale(2),
                borderRadius: 10,
                height: responsiveHeight(7),
              }}
            />
          </View>
          <View
            style={{
              paddingHorizontal: 20,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
              <CustomText style={styles.skipText}>Skip</CustomText>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingContainer>
        <Toast autoHide={true} position="top" config={toastConfig} />
      </ScrollView>
    </ImageBackground>
  );
};

export default memo(SignUpBasicDetails);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: Colors.White,
  },
  loginImageContainer: {
    paddingVertical: responsiveHeight(4),
  },
  headerContainer: {
    height: responsiveHeight(100),
    // paddingTop: ,
  },
  emailContainer: {
    paddingHorizontal: 20,
  },
  skipButton: {
    // paddingVertical: 10,
    marginTop: responsiveHeight(1.4),
    // borderWidth:1,
    width: '100%',
    borderColor: Colors.borderColor,
    borderRadius: 4,
    height: responsiveHeight(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipText: {
    fontSize: responsiveFontSize(1.8),
    fontFamily: Fonts.Regular,
    color: Colors.primary,
    textAlign: 'center',
  },
  header: {
    // marginTop: 10,
    paddingLeft: 15,
    alignSelf: 'flex-start',
    // paddingVertical: 10,
  },
  headingContainer: {
    // marginBottom: responsiveHeight(4),
    marginTop: responsiveHeight(2),
  },
  signUpHeading: {
    fontSize: responsiveFontSize(3.2),
    color: Colors.primary,
    paddingHorizontal: 20,
  },
  subHeading: {
    fontSize: responsiveFontSize(2),
    paddingHorizontal: 20,
    marginTop: responsiveHeight(1),
  },
  inputContainer: {
    height: scale(55),
    width: '100%',
    borderRadius: 4,
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(3),

    paddingHorizontal: 10,
  },
  input: {
    width: '100%',
    fontSize: responsiveFontSize(2),
    // borderColor: Colors.borderColor,
    height: scale(55),
    // paddingTop: 14,
  },
});
