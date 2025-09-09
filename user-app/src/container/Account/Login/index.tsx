import {BorderRadius, Colors} from 'configs';
import Text from 'elements/Text';
import React, {memo, useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  ImageBackground,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import {getDeviceId, getVersion} from 'react-native-device-info';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';

import {useNavigation} from '@react-navigation/native';
import {LOGIN_API} from 'configs/Const';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import scale from 'utils/scale';

import axios from 'axios';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import KeyboardAvoidingContainer from 'components/KeyboardAvoidingContainer/KeyboardAvoidingContainer';
import { CustomText } from 'components/Text/CustomText';
import Fonts from 'configs/Fonts';
import { useTheme } from 'configs/theme/ThemeProvider';
import CheckBox from 'elements/CheckBox';
import { ICON } from 'images/Icon';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { StackNavigation } from 'navigation';
import { Image } from 'react-native';
import CountryPicker from 'react-native-country-picker-modal';
import {
  CheckCircleIcon,
  XCircleIcon
} from 'react-native-heroicons/outline';
import Toast from 'react-native-toast-message';
import { getStatusBarHeightForAll } from 'style/Theme';
import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';
import { setItem } from 'utils/localStorage/asynStorage';
interface LoginProps {}
import Entypo from "react-native-vector-icons/Entypo"
import Ionicons from "react-native-vector-icons/Ionicons"
import { BlurView } from '@react-native-community/blur';
import { getShadowStyle } from 'utils/helpers/index';
export interface CountryCodeProps {
  callingCode: string[];
  cca2: string;
  currency: string[];
  flag: string;
  name: string;
  region: string;
  subregion: string;
}
const Login = memo((props: LoginProps) => {
  const {navigate, setOptions} = useNavigation<StackNavigation>();
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [loginType, setLoginType] = useState(1);
  const [isSelected, setIsSelected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [withFlag, setWithFlag] = useState<boolean>(true);
  const {theme, isDarkMode} = useTheme();
  const lastSubmittedRef = useRef<string | null>(null);
  const inFlightRef = useRef(false);
  const [countryCode, setCountryCode] = useState<string>('IN');
  const [country, setCountry] = useState<CountryCodeProps>();
  const [openCountryCodeModal, setOpenCountryCodeModal] = useState(false);
  const [withFilter, setWithFilter] = useState<boolean>(true);
  const [withAlphaFilter, setWithAlphaFilter] = useState<boolean>(true);
  const [withCallingCode, setWithCallingCode] = useState<boolean>(true);
  const [withCountryNameButton, setWithCountryNameButton] =
    useState<boolean>(false);
  const onSelect = country => {
    setCountryCode(country.cca2);
    setCountry(country);
  };

  useEffect(() => {
    setIsSelected(false);
    setMobile('');
  }, [setOptions]);

  const toastConfig = getToastConfig();
  const getFormattedNumber = (code: string, mobile: string) => {
    if (code === 'IN') return `+91${mobile}`;
    const cc = country?.callingCode?.[0] || '';
    return `+${cc}${mobile}`;
  };

  const isValidForCountry = (code: string, mobile: string) => {
    if (!mobile) return false;
    if (code === 'IN') return /^\d{10}$/.test(mobile);
    // generic 7–15 digits for other countries
    return /^\d{7,15}$/.test(mobile);
  };
  const handleInputChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    setMobile(cleaned);
    // we let useEffect handle auto-submit + Keyboard.dismiss
 if (countryCode === 'IN' && cleaned.length === 10) {
    Keyboard.dismiss();  // dismiss immediately
  }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text.trim());
  };

  const handleMobileOTPLogin = async () => {
    if (!mobile) {
      showNotification('error', 'Error', 'Please enter mobile number');
      return;
    }
    if (!isValidForCountry(countryCode, mobile)) {
      showNotification(
        'error',
        'Error',
        countryCode === 'IN'
          ? 'Mobile length must be 10 digits'
          : 'Please enter a valid mobile number',
      );
      return;
    }
    if (!isSelected) {
      showNotification('error', 'Error', 'Terms & Conditions is required.');
      return;
    }

    setLoading(true);
    const formattedNumber = getFormattedNumber(countryCode, mobile);

    try {
      const deviceId = getDeviceId();
      const appVersion = getVersion();
      const platform = Platform.OS === 'android' ? 'Android' : 'IOS';

      const response = await axios.post(LOGIN_API, {
        mobile: formattedNumber,
        device_id: deviceId,
        app_version: appVersion,
        source: 'Mobile',
        source_type: platform,
      });

      const loginResponse = response.data;
      // Success cases
          if (!loginResponse.status && loginResponse.is_number_exist === 0) {
            showNotification(
              'info',
              'Info',
              'Please create a new account.'
            );
            setTimeout(() => {
               navigate('VerifyOtp', { from: 'register', data: formattedNumber });
            }, 2500);
            return;
          }

          console.log('Login Response:', loginResponse);
         

          // Success cases
          // if (!loginResponse.status && loginResponse.is_number_exist === 0) {
          //   showNotification(
          //     'info',
          //     'Info',
          //     'Please create a new account.'
          //   );
          //   setTimeout(() => {
          //      navigate('VerifyOtp', { from: 'register', data: formattedNumber });
          //   }, 2500);
          //   return;
          // }
          if (loginResponse.status) {
            // showNotification('success', 'Success', loginResponse?.message || 'OTP Sent Successfully');
            navigate('VerifyOtp', { from: 'login', data: formattedNumber });
            setIsSelected(false);
            return;
          }

      // if (loginResponse?.status) {
      //   showNotification(
      //     'success',
      //     'Success',
      //     loginResponse?.message || 'OTP Sent Successfully',
      //   );
      //   navigate('VerifyOtp', {from: 'login', data: formattedNumber});
      //   setIsSelected(false);
      //   return;
      // }

      // API returned a handled error
      showNotification(
        'error',
        'Error',
        loginResponse?.message || 'Login failed.',
      );
      // allow retry (optional)
      lastSubmittedRef.current = null;
    } catch (error: any) {
      showNotification(
        'error',
        'Error',
        'An unexpected error occurred. Please try again.',
      );
      console.error('Login Error:', error?.message);
      lastSubmittedRef.current = null; // allow retry on failure
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    // must accept T&C
    if (!isSelected) return;
    // must be valid for country
    if (!isValidForCountry(countryCode, mobile)) return;
    // don't stack calls
    if (loading || inFlightRef.current) return;

    const formatted = getFormattedNumber(countryCode, mobile);

    // avoid resubmitting the same number while nothing changed
    // if (lastSubmittedRef.current === formatted) return;

    // guard + remember what we’re submitting
    inFlightRef.current = true;
    lastSubmittedRef.current = formatted;

    Keyboard.dismiss();
    // fire and let handleMobileOTPLogin manage loading + errors
    handleMobileOTPLogin().finally(() => {
      inFlightRef.current = false;
      // If the call failed, allow retry without edit
      // (reset the lastSubmitted so toggling T&C or re-focus can retry)
      // We detect failure if loading ended and no navigation happened.
      // Easiest: always clear on finish; the effect will not refire unless
      // something changes (user types or toggles). If you want immediate retry,
      // comment the next line.
      // lastSubmittedRef.current = null;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobile, isSelected, countryCode]);

  const privacyCheck = () => {
    setIsSelected(prev => !prev);
  };

  const handleLoginType = (type: number) => {
    setLoginType(type);
  };
  const validNow = isValidForCountry(countryCode, mobile);
  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_dark_1 : BACKGROUND_IMAGE.bg_light
      }
      style={{paddingTop: getStatusBarHeight() + 20}}
      blurRadius={4}
      
      className="px-4 flex-1 ">
      <ScrollView contentContainerStyle={styles.container}>
        <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
        <KeyboardAvoidingContainer>
          <View style={styles.bodyContainer}>
            <View style={styles.loginImageContainer}>
              <Image
                source={ICON.logo}
                style={{
                  width: '100%',
                  resizeMode: 'contain',
                  height: responsiveHeight(15),
                }}
              />
            </View>
            <View style={styles.headerContainer}>
              <Text style={styles.loginHeading}>Log In</Text>
              <CustomText style={[styles.subHeading, {color: theme.subText}]}>
                Please login to your account
              </CustomText>
            </View>

            <View style={{marginTop: 20}}>
              {/* User Login */}
              <>
                <View style={styles.inputLogin}>
                  <View
                    style={[[styles.inputContainer,{borderWidth:1,borderColor:theme.borderTransparent,backgroundColor:theme.glassBackground }]]}
                   
                    
                    >
                 
                    <Pressable
                      style={styles.countryCode}
                      onPress={() => setOpenCountryCodeModal(true)}>
                      <CountryPicker
                        {...{
                          countryCode,
                          withFilter,
                          withFlag,
                          withCountryNameButton,
                          withAlphaFilter,
                          withCallingCode,
                          onSelect,
                        }}
                        onClose={() => setOpenCountryCodeModal(false)}
                        visible={openCountryCodeModal ? true : false}
                      />
                      <CustomText
                        style={[styles.text, {color: theme.headingText}]}>
                        +{countryCode === 'IN' ? '91' : country?.callingCode}
                      </CustomText>
                    </Pressable>
                    <TextInput
                      value={mobile}
                      maxLength={countryCode === 'IN' ? 10 : 15}
                      onChangeText={handleInputChange}
                      placeholder="Mobile Number"
                      keyboardType={'numeric'}
                      style={[styles.input, {color: theme.headingText}]}
                      placeholderTextColor={theme.subText}
                    />

                    {validNow && (
                      <CheckCircleIcon
                        size={25}
                        color={Colors.Malachite}
                        style={{
                          position: 'absolute',
                          right: responsiveWidth(3),
                        }}
                      />
                    )}
                    {!validNow && !!mobile && (
                      <XCircleIcon
                        size={25}
                        color="red"
                        style={{
                          position: 'absolute',
                          right: responsiveWidth(3),
                        }}
                      />
                    )}
                  </View>
                </View>
                <View style={styles.checkboxContainer}>
                 <Pressable   onPress={privacyCheck}>
                   {
                    !isSelected ?  <Entypo name="circle" size={responsiveFontSize(3)} color={theme.subText}/> :    <Ionicons name="checkmark-circle" color={Colors.primary} size={responsiveFontSize(3)}/>
                  }
                 </Pressable>

                  <CustomText style={[styles.label, {color: theme.subText}]}   >
                    
                      <CustomText
                      onPress={privacyCheck}
                      style={{
                        color: theme.subText,
                        fontSize: responsiveFontSize(1.6),
                      }}
                     >
                     I agree to{' '}
                    </CustomText>
                    <CustomText
                    fontWeight='semibold'
                      style={{
                        color: Colors.primary,
                        fontSize: responsiveFontSize(1.6),

                      }}
                      onPress={() => navigate('PrivacyPolicy')}>
                      Privacy Policy
                    </CustomText>{' '}
                    and{' '}
                    <CustomText
                      fontWeight='semibold'
                      style={{
                        color: Colors.primary,
                        fontSize: responsiveFontSize(1.6),
                      }}
                      onPress={() => navigate('TermsAndConditions')}>
                      Terms & Conditions
                    </CustomText>
                  </CustomText>
                </View>
                <View>
                  <ButtonLinear
                    colors={[Colors.primary,Colors.BlueCrayola]}
                    white
                    loading={loading}
                    disabled={true} // 🔒 force disabled — we’re auto-submitting
                    title={loading ? 'Submitting…' : 'Send OTP'}
                    // onPress removed to avoid accidental submits
                    style={{
                      marginTop: scale(2),
                      borderRadius: BorderRadius.button,
                      height: responsiveHeight(7),
                      opacity: 0.6, // visually indicate disabled
                    }}
                  />
                </View>
                <View style={styles.signUp}>
                  <CustomText
                    style={{
                      fontSize: responsiveFontSize(2),
                      color: theme.headingText,
                    }}>
                    Don't have an account ?
                    <CustomText
                      fontWeight='semibold'
                      style={{
                        fontSize: responsiveFontSize(2),
                        color: Colors.primary,
                      }}
                      onPress={() => navigate('SignUp')}>
                      &nbsp;Sign Up
                    </CustomText>
                  </CustomText>
                </View>
              </>
            </View>
          </View>
        </KeyboardAvoidingContainer>
        <Toast config={toastConfig} position="top" topOffset={5} />
      </ScrollView>
    </ImageBackground>
  );
});

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    columnGap: 10,
  },
  loginTypeButton: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    flexDirection: 'row',
    columnGap: 3,
    borderWidth: 1,
    paddingHorizontal: 20,
    borderColor: Colors.borderColor,
    height: responsiveHeight(6),
    borderRadius: 4,
  },
  loginTypeText: {
    fontSize: responsiveFontSize(1.8),
    color: Colors.Gray,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    textAlign: 'center',
  },
  loginImageContainer: {
    marginBottom: responsiveHeight(2),

    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(90),
    height: responsiveHeight(20),
  },
  bodyContainer: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContainer: {
    marginBottom: responsiveHeight(2),
    alignItems: 'center',
    justifyContent: 'center',
  },

  heading: {
    fontSize: responsiveFontSize(2.1),
    fontFamily: Fonts.SemiBold,
  },
  loginHeading: {
    fontSize: responsiveFontSize(3),
    fontFamily: Fonts.SemiBold,
    // marginBottom: 10,
    textAlign: 'center',
    // marginTop: responsiveHeight(6),
    color: Colors.primary,
  },
  subHeading: {
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
  },
  logoApp: {
    marginTop: getStatusBarHeightForAll,
    alignSelf: 'center',
    alignItems: 'center',
  },
  logo: {
    marginTop: responsiveHeight(4),
    marginBottom: responsiveHeight(4),
    marginLeft: scale(12),
    height: responsiveHeight(10),
  },
  inputLogin: {
    // marginTop: responsiveHeight(5),
  },
  loginTitle: {
    fontSize: responsiveFontSize(2),
  },
  icon: {
    width: scale(24),
    height: scale(24, true),
  },
  flag: {
    width: scale(34),
    height: scale(22),
  },
  margin24: {
    marginTop: scale(24, true),
  },
  checkboxContainer: {
    flexDirection: 'row',
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(2),
    alignItems: 'center',
    width: '100%',
    gap:5,

    // height:50,
    borderColor:"white",
    // paddingVertical:responsiveHeight(2)
  },
  checkbox: {
    alignSelf: 'center',
  },
  label: {
    marginLeft: 2,
    fontSize: responsiveFontSize(1.6),
    marginTop: 2,
  },
  indicatorWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: Dimensions.get('screen').width / 4,
    borderRadius: 10,
    height: 80,
    alignSelf: 'center',
  },
  indicatorText: {
    fontSize: 13,
    marginTop: 12,
    color: Colors.primary,
  },
  toastContainerError: {
    height: 65,
    width: responsiveWidth(86),
    backgroundColor: '#fff',
    elevation: 4,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    borderLeftWidth: 5,
    borderLeftColor: 'red',
  },
  toastContainerSuccess: {
    height: 65,
    width: responsiveWidth(86),
    backgroundColor: '#fff',
    elevation: 4,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    borderLeftWidth: 5,
    borderLeftColor: 'green',
  },
  toastError: {
    fontSize: scale(14),
    color: 'red',
    fontWeight: 'bold',
    marginRight: 4,
  },
  toastSuccess: {
    fontSize: scale(14),
    color: 'green',
    fontWeight: 'bold',
    marginRight: 4,
  },
  toastMsg1: {fontSize: 16, fontWeight: 'bold'},
  loginLogo: {
    width: 200,
    height: 200,
    alignItems: 'center',
  },
  verifyLogo: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: scale(55),
    borderRadius: 5,
    marginBottom: 10,

  },
  countryCode: {
    flexDirection: 'row',
    // backgroundColor: '#fff',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderColor: Colors.primary,
    borderRightWidth: 1,
    // height: '60%',
  },
  text: {
    // color: '#000',
    fontSize: responsiveFontSize(2.5),
    marginLeft: -10,

    paddingTop: 4,
  },
  input: {
    flex: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    fontSize: responsiveFontSize(2.5),
    borderColor: Colors.borderColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUp: {
    alignSelf: 'center',
    marginTop: responsiveHeight(4),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    borderColor: Colors.Platinum,
  },
});