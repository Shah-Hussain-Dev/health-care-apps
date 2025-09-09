import {
  Animated,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {LOTTIE} from 'assets/lottifies';
import LottieView from 'lottie-react-native';
import EditIcon from 'react-native-vector-icons/AntDesign'
import {
  getToastConfig,
  showNotification,
  toastContainerError,
  toastContainerSuccess,
  toastError,
  toastMsg1,
  toastSuccess,
} from 'utils/toastNotification/notifications';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {useLayoutEffect} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import {BorderRadius, Colors, Routes} from 'configs';
import Container from 'elements/Layout/Container';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

import styles, {
  ACTIVE_CELL_BG_COLOR,
  CELL_BORDER_RADIUS,
  CELL_SIZE,
  DEFAULT_CELL_BG_COLOR,
  NOT_EMPTY_CELL_BG_COLOR,
} from './styles';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import Theme from 'style/Theme';
import scale from 'utils/scale';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import CrossIcon from 'react-native-vector-icons/Entypo';
import {getItem, setItem, setVendorTheme, storeCurrentUser} from 'utils/localStorage/asynStorage';
import axios from 'axios';
import {
  LOGIN_API,
  LOGIN_VERIFY_OTP_API,
  REGISTER_SEND_OTP_API,
  REGISTER_VERIFY_OTP_API,
} from 'configs/Const';
import Loader from 'components/Loader/Loader';
import Toast from 'react-native-toast-message';
import {IMAGE} from 'images/Image';
import {FadeInDown, FadeInUp} from 'react-native-reanimated';
import Fonts from 'configs/Fonts';
import {getDeviceId, getVersion} from 'react-native-device-info';
import {StackNavigation} from 'navigation';
import LinearGradient from 'react-native-linear-gradient';
import KeyboardAvoidingContainer from 'components/KeyboardAvoidingContainer/KeyboardAvoidingContainer';
import { useDispatch } from 'react-redux';
import { setMobileNumber } from 'redux/reducers/registrationSlice';
import { setVendorConfig } from 'redux/reducers/vendorSlice';
import { defaultTheme, getVendorTheme } from 'vendor/themeConfig';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import { useTheme } from 'configs/theme/ThemeProvider';
import { ImageBackground } from 'react-native';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import { CustomText } from 'components/Text/CustomText';
import { width } from 'configs/Const';
const {Value, Text: AnimatedText} = Animated;
interface VerifyPhoneNumberProps {
  verifyOTP: () => void;
  isVerified: boolean;
  mobile: string;
  handleMobileOTPLogin: () => void;
}
const CELL_COUNT = 6;
const toastConfig = getToastConfig();

const animationsColor = [...new Array(CELL_COUNT)].map(() => new Value(0));
const animationsScale = [...new Array(CELL_COUNT)].map(() => new Value(1));

const animateCell = ({hasValue, index, isFocused}) => {
  Animated.parallel([
    Animated.timing(animationsColor[index], {
      useNativeDriver: false,
      toValue: isFocused ? 1 : 0,
      duration: 250,
    }),
    Animated.spring(animationsScale[index], {
      useNativeDriver: false,
      toValue: hasValue ? 0 : 1,
      duration: hasValue ? 300 : 250,
    }),
  ]).start();
};

const VerifyPhoneNumber = () => {
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
      const {theme,isDarkMode} =useTheme();
  const [minutes, setMinutes] = useState(1);
  const [seconds, setSeconds] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPermissionGranted, setPermissionGranted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const {navigate, setOptions,goBack} = useNavigation<StackNavigation>();
  const [timerRunning, setTimerRunning] = useState(true);
  const {params} = useRoute();
  const userData = params?.userData;
  console.log("userData",JSON.stringify(userData))
  const dispatch = useDispatch();
  const renderCell = ({index, isFocused}: {index: number; isFocused: boolean}) => {
    const hasValue = Boolean(value[index]);
    const animatedCellStyle = {
      borderColor: hasValue ? Colors.Malachite : Colors.borderColor,
      backgroundColor: isFocused
        ? theme.background
        : animationsColor[index].interpolate({
            inputRange: [0, 1],
            outputRange: [theme.glassBackground, ACTIVE_CELL_BG_COLOR],
          }),
      borderRadius: animationsScale[index].interpolate({
        inputRange: [0, 1],
        outputRange: [CELL_SIZE, CELL_BORDER_RADIUS],
      }),
      transform: [
        {
          scale: animationsScale[index].interpolate({
            inputRange: [0, 1],
            outputRange: [1, 1],
          }),
        },
      ],
    };

    // Run animation on the next event loop tick
    // Because we need to first return the new style prop and then animate this value
    setTimeout(() => {
      animateCell({hasValue, index, isFocused});
    }, 0);

    return (
    <View  key={index}  className=' items-center'>
        <AnimatedText
        style={[styles.cell, animatedCellStyle,{color:theme.headingText}]}
        onLayout={getCellOnLayoutHandler(index)}>
        {hasValue ? value[index] : isFocused ? <Cursor /> : null}
      </AnimatedText>
    </View>
    );
  };


  useEffect(()=> {
    const checkPermission = async ()=>{
      let isPermissionGranted = await getItem('permissions');
      if(isPermissionGranted =="1"){
        setPermissionGranted(true)
      }else{
        setPermissionGranted(false);
      }
    }
    checkPermission();
  },[])

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  const verifyOTP = async (otp: string) => {
    setBtnLoading(true)
    try {

      let endpoint =
        params?.from === 'login'
          ? LOGIN_VERIFY_OTP_API
          : REGISTER_VERIFY_OTP_API;
      const response = await axios.post(endpoint, {
        mobile: params?.data,
        otp: otp,
        domain:userData?.domain,
        userid:userData?.userid || null
      });

      
      const result = response.data;
      // console.log("result -------------- ", result)
      if (otp.length !==6) {
        showNotification('error', 'Error',"Please Enter 6 digit verification code.");
        return;
      }
      if (!result.status) {
        showNotification('error', 'Error', result.message);
        return;
      }

      // console.log("Result ", result)
      if (
        result.status &&
        params?.from === 'login' &&
        result.data.token
      ) {
       
        showNotification('success', 'Success', result.message);
        setItem('token', result.data.token);
          
          // console.log("Vendor configuration")
        
    
        storeCurrentUser(result?.data?.profile);
        setIsVisible(false);
        setMinutes(1);
        setSeconds(0);
        setTimerRunning(false); // Stop the timer
        // showNotification('success', 'Success', result.message);
        // setTimeout(() => {
        //   if(isPermissionGranted){
        //     navigate('MainTab');
        //   }else{
        //     navigate('PermissionScreen', {from: 'login'});
        //     // navigate('GetStarted');
        //   }
        //   // navigate(Routes.Symptoms, {name: 'login'});
        // }, 1500);

        if(isPermissionGranted){
          setValue('');
          navigate('MainTab');
        }else{
          setValue('');
          navigate('PermissionScreen', {from: 'login'});
          // navigate('GetStarted');
        }
      }
      if (result.status && params?.from === 'register') {
        setIsVisible(false);
        setMinutes(1);
        setSeconds(0);
        setTimerRunning(false); // Stop the timer
        dispatch(setMobileNumber(params?.data));
        // showNotification('success', 'Success', result.message);
        // setTimeout(() => {
        //   // navigate(Routes.PermissionScreen);
        //   navigate('SignUpBasicDetails', {
        //     status: 'verified',
        //     mobile: params?.data,
        //   });
        //   // navigate(Routes.Symptoms, {name: 'login'});
        // }, 1500);
        setValue('');
        navigate('SignUpBasicDetails', {
          status: 'verified',
          mobile: params?.data,
        });
      }
    } catch (error: any) {
      const {message} = error.response.data;
      if (error.response && error.response.status) {
        // 400 status code, print error message
        showNotification(
          'error',
          'Error',
          error.response?.data?.message,
        );
      }
    }finally{
      setBtnLoading(false);
    }
  };

  const onVerify = async () => {
    if (value === '') {
      showNotification('error', 'Error', 'Please enter OTP code');
    } else {
      verifyOTP(value);
    }
  };
  const onSendAgain = useCallback(async () => {
    setValue('');
    let response;
    try {
      const deviceId = getDeviceId();
      const appVersion = getVersion();

      const platform = Platform.OS === 'android' ? 'Android' : 'IOS';
      if (params?.from === 'login') {
        response = await axios.post(LOGIN_API, {
          mobile: params?.data,
          device_id: deviceId,
          app_version: appVersion,
          source: 'Mobile',
          source_type: platform,
        });
      } else {
        response = await axios.post(REGISTER_SEND_OTP_API, {
          mobile: params?.data,
        });
      }

      if (response?.data?.status === true) {
        showNotification('success', 'Success', response?.data?.message);
        setIsVisible(false);
        setMinutes(1);
        setSeconds(0);
        setTimerRunning(true);
      } else {
        showNotification('error', 'Error', response?.data?.message);
      }
    } catch (error) {
      const {message} = error?.response?.data;
      showNotification('error', 'Error', message);
    }
  }, []);

  useEffect(() => {
    if (timerRunning) {
      const interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else {
          if (minutes > 0) {
            setSeconds(59);
            setMinutes(minutes - 1);
          } else {
            clearInterval(interval);
            setIsVisible(true);
            setTimerRunning(false); // Stop the timer
          }
        }
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [seconds, minutes, timerRunning]);

  return (
         <ImageBackground
           source={isDarkMode ? BACKGROUND_IMAGE.bg_dark_1 : BACKGROUND_IMAGE.bg_light}
                    style={{ paddingTop:getStatusBarHeight()-20,flex:1}}
                    blurRadius={10}
                   >
    <ScrollView style={{flex:1,}}>
       <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
       <KeyboardAvoidingContainer> 
      
          <View style={mainStyles.header}>
            <ButtonIconHeader title={'Verification'} titleColor={theme.headingText} backgroundColor='transparent' tintColor={theme.headingText}  borderColor={theme.headingText} />
          </View>
          <View style={{width: responsiveWidth(80), alignSelf: 'center'}}>
            {/* <View
             
              style={{width: '100%'}}>
              <LottieView
                source={LOTTIE.optVerification}
                autoPlay
                loop
                resizeMode="contain"
                style={{height: responsiveHeight(30), width: '100%'}}
              />
            </View> */}
             <View style={styles.loginImageContainer}>
            <Image
              source={IMAGE.verification_img}
              style={{
                // width: '100%',
                resizeMode: 'contain',
                height: responsiveHeight(35),
                width: responsiveWidth(100),
                alignSelf: 'center',
                 marginTop: responsiveHeight(4),
              }}
            />
          </View>
          </View>
          <View>
            <CustomText
              style={{
                fontSize: responsiveFontSize(2),
                textAlign: 'center',
                color: theme.subText,
              
                lineHeight: responsiveFontSize(3),
              }}>
              Enter OTP sent to your number
            </CustomText>
            <CustomText
             fontWeight='semibold'
              style={{
                fontSize: responsiveFontSize(2.5),
                textAlign: 'center',
                color:theme.headingText,
                marginTop: 5,
              }}>
              {params?.data} <EditIcon onPress={()=>goBack()} name='edit' size={responsiveFontSize(2.5)} color={Colors.primary}/>
            </CustomText>
          </View>
          <View style={{marginTop: responsiveHeight(3)}}>
            <CodeField
              ref={ref}
              {...props}
              value={value}
             onChangeText={(text) => {
                const numericText = text.replace(/[^0-9]/g, '');
                setValue(numericText);

                // ✅ Auto submit when 6 digits are entered
                if (numericText.length === CELL_COUNT) {
                  verifyOTP(numericText);
                }
              }}
              cellCount={CELL_COUNT}
              rootStyle={styles.codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={renderCell}
            />
          </View>

        
          <View style={{paddingHorizontal: 20}}>
            <View >
              <ButtonLinear
                white
                title={'Verify'}
                loading={btnLoading}
                colors={[Colors.primary,Colors.BlueCrayola]}
                style={mainStyles.buttonLinear}
                // children={
                //   <Image
                //     source={require('images/Icon/ic_next.png')}
                //     style={mainStyles.buttonChildren}
                //   />
                // }
                onPress={onVerify}
              />
            </View>
          </View>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'row',
              marginTop: responsiveHeight(2),
            }}>
            {seconds > 0 && (
              <View  style={{
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
                alignSelf: 'center',
              }}>
                <CustomText style={{color:theme.headingText,textAlign:'center',fontSize:responsiveFontSize(2)}}>Resend in {''}

                <CustomText style={{color: Colors.RedNeonFuchsia, fontWeight: '700',textAlign:'center',fontSize:responsiveFontSize(2),marginTop:5}}>
                  {minutes < 10 ? `0${minutes}` : minutes}:
                  {seconds < 10 ? `0${seconds}` : seconds}
                </CustomText>
                </CustomText>
               
                
              </View>
            )}
            {seconds === 0 && isVisible && (
              <TouchableOpacity
                onPress={onSendAgain}
                style={{
                  paddingHorizontal: 15,
                  paddingVertical: 8,
                  borderRadius: 4,
                }}>
                <CustomText
                  style={{
                    textAlign: 'center',
                    color: theme.headingText,
                    fontSize: responsiveFontSize(2),
                    lineHeight: responsiveFontSize(2.5),
                    marginTop:10
                  }}>
                  Resend Code
                </CustomText>
              </TouchableOpacity>
            )}
          </View>
        </KeyboardAvoidingContainer>
        <Toast autoHide={true} position="top" config={toastConfig} />
      </ScrollView>
          </ImageBackground>

  );
};

export default VerifyPhoneNumber;

const mainStyles = StyleSheet.create({
  mainContainer: {backgroundColor: '#fff'},
  container: {
    flex: 1,
    paddingHorizontal: responsiveWidth(6),
    backgroundColor: '#fff',
  },
  header: {
    paddingLeft: 15,
    alignItems: 'flex-start',
    paddingVertical: 10,
  },
  headerContainer:{
    height: "100%"
  },
  enterCode: {
    marginBottom: responsiveHeight(3),
  },
  logoApp: {
    alignSelf: 'center',
    alignItems: 'center',
  },
  logo: {
    marginTop: responsiveHeight(4),
    marginLeft: scale(12),
    height: responsiveHeight(7),
  },
  buttonChildren: {
    ...Theme.icons,
    marginLeft: 8,
  },
  buttonLinear: {
    marginTop: responsiveHeight(4),
    borderRadius: BorderRadius.button,
    height:responsiveHeight(7)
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
  toastMsg1: {fontSize: 16, fontWeight: 'bold', color: Colors.Dark},
});
