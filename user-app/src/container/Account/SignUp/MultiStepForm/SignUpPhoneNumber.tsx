import React, {memo, useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Keyboard,
  Text,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import {BorderRadius, Colors, Routes} from 'configs';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import scale from 'utils/scale';
import {useNavigation} from '@react-navigation/native';
import {CHECK_NUMBER_EXIST_API, REGISTER_SEND_OTP_API} from 'configs/Const';

import CrossIcon from 'react-native-vector-icons/Entypo';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import Toast from 'react-native-toast-message';
import {showNotification} from 'utils/toastNotification/notifications';
import Fonts from 'configs/Fonts';
import {ICON} from 'images/Icon';
import Animated, {FadeInDown, FadeInUp} from 'react-native-reanimated';
import axios from 'axios';
import CountryPicker, {Country} from 'react-native-country-picker-modal';
import Loader from 'components/Loader/Loader';
import {CountryCodeProps} from 'container/Account/Login';
import {useDispatch} from 'react-redux';
import {setMobileNumber} from 'redux/reducers/registrationSlice';
import {DevicePhoneMobileIcon} from 'react-native-heroicons/solid';
import {StackNavigation} from 'navigation';
import {IMAGE} from 'images/Image';
import {Image} from 'react-native';
import BrandLogo from 'components/Logo/BrandLogo';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import {CheckCircleIcon, XCircleIcon} from 'react-native-heroicons/outline';
import KeyboardAvoidingContainer from 'components/KeyboardAvoidingContainer/KeyboardAvoidingContainer';
import {CustomText} from 'components/Text/CustomText';
import {getStatusBarHeightForAll} from 'style/Theme';
import {useTheme} from 'configs/theme/ThemeProvider';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';

const SignUpPhoneNumber = () => {
  const [mobile, setMobile] = useState<string>('');
  const dispatch = useDispatch();
  const {theme,isDarkMode} = useTheme();
  const [isSelected, setIsSelected] = useState<boolean>(false);
  const [isBlurred, setIsBlurred] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [withFlag, setWithFlag] = useState<boolean>(true);
  const [countryCode, setCountryCode] = useState<string>('IN');
  const [country, setCountry] = useState<CountryCodeProps>();
  const [openCountryCodeModal, setOpenCountryCodeModal] = useState(false);
  const [withEmoji, setWithEmoji] = useState<boolean>(true);
  const [withFilter, setWithFilter] = useState<boolean>(true);
  const [withAlphaFilter, setWithAlphaFilter] = useState<boolean>(true);
  const [withCallingCode, setWithCallingCode] = useState<boolean>(true);
  const {navigate} = useNavigation<StackNavigation>();
  const [withCountryNameButton, setWithCountryNameButton] =
    useState<boolean>(false);
  const onSelect = (country: any): void => {
    setCountryCode(country.cca2);
    setCountry(country);
  };

  const handleInputChange = (text: string) => {
    setMobile(text.replace(/[^0-9]/g, ''));
    if (countryCode === 'IN' && text.length === 10) {
      // Hide the keyboard
      Keyboard.dismiss();
    }
  };

  const TextNavigation = () => {
    navigate('SignUpBasicDetails', {
      status: 'verified',
      mobile: mobile,
    });
  };
  const handleMobileOTPLogin = async () => {
    if (!mobile) {
      showNotification('error', 'Error', 'Please enter mobile number');
    } else if (countryCode === 'IN' && mobile.length !== 10) {
      showNotification('error', 'Error', 'Mobile length must be 10 digits');
    } else {
      let formattedNumber =
        countryCode === 'IN'
          ? `+91${mobile}`
          : `+${country?.callingCode + mobile}`;
      try {
        setLoading(true);
        const res = await axios.post(CHECK_NUMBER_EXIST_API, {
          mobile: formattedNumber,
        });
        console.log('Response from check number exist:', res.data);
        const isNumberNotExist = res.data;
        if (!isNumberNotExist.status) {
          showNotification('error', 'Error', isNumberNotExist?.message);
          return;
        }
        if (isNumberNotExist.status) {
          const response = await axios.post(REGISTER_SEND_OTP_API, {
            mobile: formattedNumber,
          });

          const loginResponse = response.data;
          if (loginResponse.status === false) {
            showNotification('error', 'Error', loginResponse?.message);
          }
          if (loginResponse.status === true) {
            dispatch(setMobileNumber(formattedNumber));
            showNotification('success', 'Success', loginResponse?.message);
            setTimeout(() => {
              navigate('VerifyOtp', {
                from: 'register',
                data: formattedNumber,
              });
            }, 1000);
            setIsSelected(false);
          } else {
            showNotification('error', 'Error', loginResponse?.message);
          }
        }
      } catch (error: any) {
        showNotification('error', 'Error', 'Invalid Mobile Number');
      } finally {
        setLoading(false);
      }
    }
  };
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  return (
    <ScrollView onScroll={handleScroll} showsVerticalScrollIndicator={false} style={styles.container}>
        <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
      <KeyboardAvoidingContainer>
        <View style={styles.headingContainer}>
          <CustomText fontWeight="semibold" style={styles.signUpHeading}>
            Create Account
          </CustomText>
          <CustomText style={[styles.subHeading, {color: theme.headingText}]}>
            Please create your account
          </CustomText>
        </View>
        <View style={styles.loginImageContainer}>
          <Image
            source={IMAGE.create_account_img}
            style={{
              width: '100%',
              resizeMode: 'contain',
              height: responsiveHeight(35),
            }}
          />
        </View>
        <View style={styles.inputLogin}>
          <CustomText
            style={{
              color: theme.headingText,
              fontSize: responsiveFontSize(2),
            }}>
            Country
          </CustomText>
          <TouchableOpacity
            style={[styles.countryCode,{borderWidth:1,borderColor:theme.borderTransparent,backgroundColor:theme.glassBackground }]}
            onPress={() => setOpenCountryCodeModal(true)}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                // flex: 1,
                justifyContent: 'center',
              }}>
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
                // fontWeight="semibold"
                style={[styles.text, {color: theme.headingText}]}
                className="">
                +{countryCode === 'IN' ? '91' : country?.callingCode}
              </CustomText>
            </View>
            <View
              className="w-[1px] h-[50%] "
              style={{backgroundColor:theme.subText}}
            />
            <View style={{ marginLeft:10}}>
              <CustomText
                // fontWeight="semibold"
                style={[styles.text, {color: theme.headingText}]}>
                {countryCode === 'IN' ? 'India' : country?.name?.length > 10 ? country?.name?.slice(0, 10) + '...' : country?.name}
              </CustomText>
            </View>
          </TouchableOpacity>
          <Text
            style={{
              color: theme.headingText,
              fontSize: responsiveFontSize(2),
              marginTop: responsiveHeight(3),
              marginBottom:4
            }}>
            Mobile
          </Text>
          <View  style={[styles.inputContainer,{borderWidth:1,borderColor:theme.borderTransparent,backgroundColor:theme.glassBackground }]} >
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <DevicePhoneMobileIcon
                color={theme.subText}
                size={responsiveFontSize(3)}
                style={{marginLeft: 10}}
              />
              <TextInput
                value={mobile}
                onChangeText={handleInputChange}
                placeholder="Mobile Number"
                keyboardType={'numeric'}
                maxLength={countryCode === 'IN' ? 10 : 15}
                style={[styles.input, {color: theme.headingText}]}
                placeholderTextColor={theme.subText}
              />
            </View>

            {mobile.length === 10 && (
              <CheckCircleIcon
                size={responsiveFontSize(3)}
                color={Colors.Malachite}
                style={{position: 'absolute', right: responsiveWidth(3)}}
              />
            )}
            {(mobile.length < 10 && mobile) || mobile.length > 10 ? (
              <XCircleIcon
                size={responsiveFontSize(3)}
                color="red"
                style={{position: 'absolute', right: responsiveWidth(3)}}
              />
            ) : null}
          </View>
        </View>
        <View style={{paddingHorizontal: 20, marginTop: 20}}>
          <ButtonLinear
            white
            loading={loading}
            colors={[Colors.primary,Colors.BlueCrayola]}
            title={'Send OTP'}
            onPress={handleMobileOTPLogin}
            style={{
              marginTop: scale(2),
              borderRadius: BorderRadius.button,
              height: responsiveHeight(7),
            }}
          />
        </View>
        <View style={styles.login}>
          <CustomText
            style={{
              fontSize: responsiveFontSize(2),
              color: theme.headingText,
            }}>
            Already have an account ?
            <CustomText
            fontWeight='semibold'
              style={{
                fontSize: responsiveFontSize(2),
                color: Colors.primary,
              }}
              onPress={() => navigate('Login')}>
              &nbsp;Login
            </CustomText>
          </CustomText>
        </View>
        {/* <Loader loading={loading} /> */}
      </KeyboardAvoidingContainer>
    </ScrollView>
  );
};

export default memo(SignUpPhoneNumber);

const styles = StyleSheet.create({
  container: {},
  inputLogin: {
    paddingHorizontal: 20,
  },
  subHeading: {
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
  },
  signUpLogo: {
    marginTop: getStatusBarHeightForAll,
    alignSelf: 'center',
    alignItems: 'center',
  },
  loginImageContainer: {
    // paddingVertical: responsiveHeight(4),
  },
  login: {
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
    justifyContent: 'flex-end',
    borderRadius: 16,
    borderColor: Colors.Platinum,
  },
  buttonChildren: {
    height: 20,
    width: 20,
    marginLeft: 8,
  },
  logoText: {
    fontSize: responsiveFontSize(2.5),
    // fontFamily: Fonts.SemiBold,
    color: Colors.White,
  },

  signUpHeading: {
    fontSize: responsiveFontSize(2.5),
    color: Colors.primary,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  headingContainer: {
    marginBottom: responsiveHeight(1),
    marginTop: responsiveHeight(3),
  },
  heading: {
    fontSize: responsiveFontSize(2.1),
    // fontFamily: Fonts.SemiBold,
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
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 10,
    borderRadius: 4,
    height: scale(55),
  },

  text: {
    fontSize: responsiveFontSize(2),
    marginLeft: -10,
    paddingTop: 4,
    textAlign: 'center',
  },
  input: {
    flex: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    fontSize: responsiveFontSize(2.5),
    justifyContent: 'center',
    alignItems: 'center',
  },



 
});
