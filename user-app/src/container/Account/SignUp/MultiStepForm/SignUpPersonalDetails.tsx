import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  ImageBackground,
  NativeSyntheticEvent,
  NativeScrollEvent,
  BackHandler,
} from 'react-native';
import React, {memo, useState} from 'react';
import {Colors, Routes} from 'configs';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Fonts from 'configs/Fonts';
import NextIcon from 'react-native-vector-icons/MaterialIcons';
import validationEmail from 'utils/validation/email';
import {
  getToastConfig,
  showNotification,
  toastContainerError,
  toastContainerSuccess,
  toastError,
  toastMsg1,
  toastSuccess,
} from 'utils/toastNotification/notifications';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import CrossIcon from 'react-native-vector-icons/Entypo';
import scale from 'utils/scale';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import moment from 'moment';
import UserIcon from 'react-native-vector-icons/AntDesign';
import CalendarIcon from 'react-native-vector-icons/Ionicons';
import {ICON} from 'images/Icon';
import axios from 'axios';
import {REGISTER_API} from 'configs/Const';
import {setItem, storeCurrentUser} from 'utils/localStorage/asynStorage';
import {useSelector} from 'react-redux';
import {RootState} from 'redux/store/store';
import {getDeviceId, getVersion} from 'react-native-device-info';
import {StackNavigation} from 'navigation';
import LinearGradient from 'react-native-linear-gradient';
import KeyboardAvoidingContainer from 'components/KeyboardAvoidingContainer/KeyboardAvoidingContainer';
import { IMAGE } from 'images/Image';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import { useTheme } from 'configs/theme/ThemeProvider';
import { CustomText } from 'components/Text/CustomText';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
const toastConfig = getToastConfig();
const SignUpPersonalDetails = () => {
  const [name, setName] = useState<string>('');
  const {isDarkMode, theme} = useTheme();
    const [isBlurred, setIsBlurred] = useState<boolean>(false);
  const navigation = useNavigation<StackNavigation>();
  const [loading, setLoading] = useState<boolean>(false);
  const mobileNumber = useSelector(
    (state: RootState) => state.registration.mobileNumber,
  );
  const emailAddress = useSelector(
    (state: RootState) => state.registration.email,
  );

  console.log("mobileNumber",mobileNumber)
  const [dob, setDob] = useState<string>('YYYY-MM-DD');
  const [gender, setGender] = useState<string>('');
  const handleInputChange = (text: string) => {
    setName(text);
  };
  const route = useRoute();
  // disable backbuton 
  useFocusEffect(
    React.useCallback(() => {
      const handleBackButton = () => {
        const currentRouteName: string = route.name;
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

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  const handleGender = (gender: string) => {
    setGender(gender);
  };

  const handleConfirm = (date: any) => {
    let date_of_birth = moment(date).format('YYYY-MM-DD');
    hideDatePicker();
    setDob(date_of_birth);
  };

  const handleRegistration = async () => {
    if (!name) {
      showNotification('error', 'Error', 'Name is required.');
    } else if (dob === 'YYYY-MM-DD') {
      showNotification('error', 'Error', 'Date of Birth is required.');
    } else if (!gender) {
      showNotification('error', 'Error', 'Gender is required.');
    } else {
      try {
        setLoading(true);
        const deviceId = getDeviceId();
        const appVersion = getVersion();
        const platform = Platform.OS === 'android' ? 'Android' : 'IOS';
        let payload = {
          mobile: mobileNumber,
          gender: gender.toLowerCase(),
          name: name,
          email: emailAddress,
          date_of_birth: dob,
          kiosk_id: 'TESTLKO001',
          device_id: deviceId,
          app_version: appVersion,
          source: 'Mobile',
          source_type: platform,
          // age: calculateAge(dob),
          // photo: image?.data,
        };
        if (
          (payload.mobile && payload.gender,
          payload.name,
          payload.email,
          payload.date_of_birth,
          payload.kiosk_id)
        ) {
          const response = await axios.post(REGISTER_API, payload);

          const data = response.data;
          if (data.status) {
            // showNotification('success', 'Success', 'Register successfully.');
            setItem('token', data?.data.token);
            storeCurrentUser(data?.data?.profile);
            showNotification('success', 'Success', 'Register successfully.');
            setTimeout(() => {
              navigation.navigate('PermissionScreen', {from: 'register'});
              // navigate(Routes.MainTab);
              // navigate(Routes.Symptoms, {name: 'login'});
            }, 1500);
          } else {
            showNotification('error', 'Error', data?.message);
          }
        }
      } catch (error) {
        const {status, message} = error.response.data;
        showNotification('error', 'Error', message);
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
       <ImageBackground
           source={isDarkMode ? BACKGROUND_IMAGE.bg_dark_1 : BACKGROUND_IMAGE.bg_light}
          style={{flex: 1, paddingTop: 15}}
          blurRadius={10}>
    <ScrollView  onScroll={handleScroll} showsVerticalScrollIndicator={false} style={styles.container}>
    <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />

      <KeyboardAvoidingContainer offset={responsiveHeight(-24)}>
      <View style={styles.header}>
            <ButtonIconHeader
              titleColor={theme.headingText}
              backgroundColor="transparent"
              tintColor={theme.headingText}
              borderColor={theme.headingText}
            />
          </View>
        <View>
        <View
             style={styles.headingContainer}>
             <CustomText fontWeight='semibold' style={styles.signUpHeading}>
               Thanks!  {"\n"}Just a few more details and we are done!
             </CustomText>
           </View>
           <View style={styles.loginImageContainer}>
            <Image
              source={IMAGE.thanku_img}
              style={{
                width: '100%',
                resizeMode: 'contain',
                height: responsiveHeight(30),
              }}
            />
          </View>
           <View
             style={styles.emailContainer}>
             <CustomText style={{    color: theme.headingText,fontSize:responsiveFontSize(2)}}>
               Name
             </CustomText>
            <View style={[styles.inputContainer,{backgroundColor:theme.glassBackground,borderWidth:1,borderColor:theme.borderTransparent}]} >
               <UserIcon
                 name="user"
                 color={theme.headingText}
                 size={responsiveFontSize(3)}
               />
               <TextInput
                 value={name}
                 onChangeText={handleInputChange}
                 placeholder="Enter your name"
                 style={[styles.input, {color: theme.headingText}]}
                 placeholderTextColor={theme.headingText}
                 
               />
             </View>
             <View
              >
               <CustomText style={{color: theme.headingText,fontSize:responsiveFontSize(2)}}>
                 Date of Birth
               </CustomText>
               <TouchableOpacity style={[styles.dob,{backgroundColor:theme.glassBackground,borderWidth:1,borderColor:theme.borderTransparent}]} onPress={showDatePicker} >
                 <UserIcon
                   name="calendar"
                   color={theme.headingText}
                   size={responsiveFontSize(3)}
                 />
                 <CustomText
                   style={{
                     fontSize: responsiveFontSize(2),
                     paddingTop: 5,
                     marginLeft:5,
                     color: theme.headingText,
                   }}>
                   {dob}
                 </CustomText>
               </TouchableOpacity>

               <DateTimePickerModal
                 isVisible={isDatePickerVisible}
                 mode="date"
                 onConfirm={handleConfirm}
                 onCancel={hideDatePicker}
                 maximumDate={moment().subtract(18, 'years').toDate()}
                 minimumDate={moment().subtract(100, 'years').toDate()}
               />
             </View>
           </View>

           <View
             style={styles.genderContainer} >
             <CustomText style={{ color: theme.headingText,fontSize:responsiveFontSize(2)}}>
               Gender
             </CustomText>
             <View
               style={{
                 flexDirection: 'row',
                 justifyContent: 'space-between',
                 gap: 20,
               }}>
               <TouchableOpacity
                 style={{
                   justifyContent: 'center',
                   alignItems: 'center',
                  //  borderColor: gender === 'male' ? Colors.BlueCrayola : 'transparent',
                   paddingVertical: 10,
                   borderRadius: 4,
                  //  borderWidth: 1,
                   flexDirection: 'row',
                   flex: 1,
                   elevation: gender === 'male' ? 4 : 0,
                   gap: 10,
                   backgroundColor:
                     gender === 'male' ? Colors.primary :  theme.glassBackground,
                 }}
                 onPress={() => handleGender('male')}>
                 <Image
                   source={ICON.genderMale}
                   style={[
                     styles.genderIcon,
                     gender === 'male'
                       ? {tintColor: Colors.White}
                       : {tintColor: Colors.Gray},
                   ]}
                 />
                 <CustomText
                   style={[
                     styles.genderText,
                     gender === 'male'
                       ? {color: Colors.White}
                       : {color: Colors.Gray},
                   ]}>
                   Male
                 </CustomText>
               </TouchableOpacity>
               <TouchableOpacity
                 style={{
                   justifyContent: 'center',
                   alignItems: 'center',
                   borderColor:
                     gender === 'female' ? Colors.BlueCrayola : 'transparent',
                   paddingVertical: 10,
                   borderRadius: 4,
                   borderWidth: 1,
                   flexDirection: 'row',
                   flex: 1,
                   gap: 10,
                   elevation: gender === 'female' ? 4 : 0,
                   backgroundColor:
                     gender === 'female'  ? Colors.BlueCrayola :  theme.glassBackground,
                 }}
                 onPress={() => handleGender('female')}>
                 <Image
                   source={ICON.genderFemale}
                   style={[
                     styles.genderIcon,
                     gender === 'female'
                       ? {tintColor: Colors.White}
                       : {tintColor: Colors.Gray},
                   ]}
                 />
                 <CustomText
                   style={[
                     styles.genderText,
                     gender === 'female'
                       ? {color: Colors.White}
                       : {color: Colors.Gray},
                   ]}>
                   Female
                 </CustomText>
               </TouchableOpacity>
             </View>
           </View>
           <View
             style={{paddingHorizontal: 20, marginBottom: 20, marginTop: 30}}>
             <ButtonLinear
               white
               colors={[Colors.primary,Colors.BlueCrayola]}
               title={'Register'}
               loading={loading}
               onPress={handleRegistration}
               style={{marginTop: scale(2), borderRadius: 10,height:responsiveHeight(7), }}
             />
           </View>
        </View>
      </KeyboardAvoidingContainer>
      <Toast autoHide={true} position="bottom" config={toastConfig} />
    </ScrollView>
    </ImageBackground>
  );
};

export default memo(SignUpPersonalDetails);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emailContainer: {
    paddingHorizontal: 20,
  },
  loginImageContainer: {
    paddingVertical: responsiveHeight(4),
  },
  genderContainer: {
    paddingHorizontal: 20,
    marginTop: responsiveHeight(3),
  },
  genderIcon: {
    width: responsiveWidth(8),
    height: responsiveWidth(8),
    tintColor: Colors.Gray,
  },
  genderText: {
    fontSize: responsiveFontSize(1.8),
    marginTop: 4,
  },
  subHeading: {
    fontSize: responsiveFontSize(1.5),
  },
  skipButton: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginTop: responsiveHeight(1.4),
    alignSelf: 'center',
  },
  skipText: {
    fontSize: responsiveFontSize(2),
    fontFamily: Fonts.SemiBold,
    color: Colors.primary,
    textAlign: 'center',
  },
  header: {
    paddingLeft: 20,
    alignSelf: 'flex-start',
    paddingVertical: 10,
  },
  headingContainer: {
    marginTop: responsiveHeight(3),
    paddingHorizontal: 22,
  },
  signUpHeading: {
    fontSize: responsiveFontSize(3),
    color: Colors.primary,
  },
  headerContainer: {
    height:responsiveHeight(100),
  },
  inputContainer: {
    height: scale(55),
    width: '100%',
    borderRadius: 4,
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(3),
    // borderWidth: 1,
    paddingHorizontal: 10,
    color: Colors.Gray,
  },
  input: {
    width: '100%',
    fontSize: responsiveFontSize(2),
    borderColor: Colors.borderColor,
    height: scale(55),
    // paddingTop: 14,
  },
  dob: {
    height: scale(55),
    width: '100%',
    borderRadius: 4,
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
    // borderWidth: 1,
    paddingHorizontal: 10,
    color: Colors.Gray,
  },
});
