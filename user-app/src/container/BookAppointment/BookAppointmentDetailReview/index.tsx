import React, {useEffect, useLayoutEffect, useState} from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import {
  getToastConfig,
  showNotification,
  toastContainerError,
  toastContainerSuccess,
  toastError,
  toastMsg1,
  toastSuccess,
} from 'utils/toastNotification/notifications';
import Calender from 'react-native-vector-icons/AntDesign';
import {Avatar, Button, Card} from 'react-native-paper';
import {getBottomSpace} from 'react-native-iphone-x-helper';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';

import CrossIcon from 'react-native-vector-icons/Entypo';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {useNavigation, useRoute} from '@react-navigation/native';
import {DOCTOR_LIST, width} from 'configs/Const';
import Layout from 'elements/Layout/Layout';
import {ICON} from 'images/Icon';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import Theme, {getStatusBarHeightForAll} from 'style/Theme';
import {Colors, Routes} from 'configs';
import {

  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Loader from 'components/Loader/Loader';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';

import moment from 'moment';
import Header from 'components/Header/Header';
import {
  CheckBadgeIcon,
  LockClosedIcon,
  MapPinIcon,
} from 'react-native-heroicons/solid';
import {AVATAR} from 'images/Avatar';
import axios from 'axios';
import MiniLoader from 'components/Loader/MiniLoader';
import Fonts from 'configs/Fonts';
import {RootState} from 'redux/store/store';
import {useSelector} from 'react-redux';
import {StackNavigation} from 'navigation';
import {formatTimeToAMPM} from 'utils/time/formatTime';
import useCustomHeader from 'hooks/useCustomHeader';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import {DoctorList} from 'utils/types/doctorListTypes';
import {getUserToken} from 'utils/localStorage/asynStorage';
import ProfileDoctor from 'components/DoctorProfile/ProfileDoctor';
import {BACKGROUND_IMAGE} from 'images/Image/background';
import {useTheme} from 'configs/theme/ThemeProvider';
import { CustomText } from 'components/Text/CustomText';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

const BookAppointmentDetailReview = () => {
  const route = useRoute();
  const {navigate, setOptions} = useNavigation<StackNavigation>();
  const {theme, isDarkMode} = useTheme();

  const toastConfig = getToastConfig();
  const formData = useSelector(
    (state: RootState) => state.appointment.formData,
  );
  const [doctor, setDoctor] = useState<DoctorList>();
  const [loading, setLoading] = useState<boolean>(true);
  const [btnLoading, setBtnLoading] = useState<boolean>(false);
  let patientDetails = route.params?.bookingPerson;
  const inputDate = moment(formData?.date, 'YYYY-MM-DD');
  const formattedDate = inputDate.format('MMMM D, YYYY');

  useEffect(() => {
    const getDoctorList = async () => {
      setLoading(true);
      try {
        const response = await axios.post(DOCTOR_LIST, {
          kiosk_id: 'TESTLKO001',
        });
        let selectedDr = response.data.data.doctors.filter(
          dr => dr.id === formData?.doctor_id,
        );

        setDoctor(selectedDr[0]);
      } catch (error) {
        // console.log('Error during fetching doctor list', error);
      } finally {
        setLoading(false);
      }
    };
    getDoctorList();
  }, []);
  let doctorDetails = doctor;
  const onConfirmBooking = async () => {
    const payload = formData;
    setBtnLoading(true);
    try {
      const response = await apiCallWithHeader(
        'patients/create_appointment',
        'POST',
        payload,
      );
      if (!response?.status) {
        showNotification('error', 'Error', response?.message);
      } else {
        showNotification('success', 'Success', response?.message);
        setTimeout(() => {
          navigate('BookAppointmentSuccessfull');
        }, 1500);
      }
    } catch (error) {
      if (error.response) {
        console.error('Error response data:', error.response.data);
        console.error('Error response status:', error.response.data);
      }
      showNotification('error', 'Error', 'Error During Appointment booking');
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <ImageBackground
      source={
        isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1
      }
      style={{
        flex: 1,
        // paddingBottom: responsiveHeight(5),
        paddingTop: getStatusBarHeight() + 15,
      }}
      blurRadius={10}
      className=" ">
      <Header
        title="Review Appointment"
        style={{marginLeft: 20}}
        tintColor={theme.headingText}
        titleColor={theme.headingText}
        borderColor={theme.headingText}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <View className="w-full " style={{marginBottom: responsiveHeight(10)}}>
          <ProfileDoctor doctorProfile={doctor} />
          <View className={` rounded-2xl  mx-5  px-4  py-3`} style={{backgroundColor:theme.glassBackground}}>
            <View className="flex-row  items-center  justify-between gap-x-2">
              <CustomText
                fontWeight='semibold'
                style={{fontSize: responsiveFontSize(2),color:theme.headingText}}>
                Scheduled Appointment
              </CustomText>
              {/* <Image
                source={ICON.appointment}
                style={{height: 25, width: 25, }}
              /> */}
              <Calender name="calendar" size={25} color={Colors.BlueCrayola} />
            </View>
            <View className="flex-row justify-between items-center my-2">
              <View>
                <CustomText style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>Date</CustomText>
              </View>
              <View>
                <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>
                  {formattedDate}
                </CustomText>
              </View>
            </View>
            <View className="flex-row justify-between items-center my-2">
              <View>
                <CustomText style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>Time</CustomText>
              </View>
              <View>
                <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>
                  {formatTimeToAMPM(formData?.time)}
                </CustomText>
              </View>
            </View>
            <View className="flex-row justify-between items-center my-2">
              <View>
                <CustomText style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>Package </CustomText>
              </View>
              <View>
                <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>
                  {formData?.appointment_type}
                </CustomText>
              </View>
            </View>
          </View>
          {/* <View className="h-[1px] bg-slate-100 mt-4 w-full"></View> */}
          <View className={`rounded-2xl mx-5  px-4 mt-4 py-3 `} style={{backgroundColor:theme.glassBackground}}>
            <View className="flex-row  items-center  justify-between gap-x-2">
              <CustomText
                fontWeight='semibold'
                style={{fontSize: responsiveFontSize(2),color:theme.headingText}}>
                User Info
              </CustomText>
              <Calender name="user" size={25} color={Colors.BlueCrayola} />
            </View>
            <View className="flex-row justify-between items-center my-2">
              <View>
                <CustomText style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>Full Name</CustomText>
              </View>
              <View>
                <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>
                  {patientDetails?.full_name || patientDetails?.name}
                </CustomText>
              </View>
            </View>
            <View className="flex-row justify-between items-center my-2">
              <View>
                <CustomText style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>Gender</CustomText>
              </View>
              <View>
                <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>
                  {!patientDetails?.gender ? 'Male' : 'Female'}
                </CustomText>
              </View>
            </View>
            <View className="flex-row justify-between items-center my-2">
              <View>
                <CustomText style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>Age</CustomText>
              </View>
              <View>
                <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>
                  {patientDetails?.age ? patientDetails?.age + 'y' : null}
                </CustomText>
              </View>
            </View>
            <View className="flex-row justify-between items-center my-2">
              <View style={{flex: 1}}>
                <CustomText style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>Problem</CustomText>
              </View>
              <View>
                <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(1.7),color:theme.headingText}}>
                  {formData?.problem?.trim()}
                </CustomText>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <View
        className={`justify-center w-full  absolute bottom-0 pb-3`}
        style={{
          borderTopEndRadius: 10,
          borderTopStartRadius: 10,
          backgroundColor:theme.glassBackground,
          borderWidth:1,
          borderColor:theme.borderTransparent
        }}>
        <View className="flex-row items-center justify-center py-2 gap-2">
          <Image source={ICON.security} style={{tintColor: Colors.Gray}} />
          <CustomText
            className=""
            style={{fontSize: responsiveFontSize(1.5),color:theme.text}}>
            You details will remain 100% private and secure
          </CustomText>
        </View>
        <ButtonLinear
          onPress={onConfirmBooking}
           colors={[Colors.primary,Colors.BlueCrayola]}
          white
          loading={btnLoading}
          title="Confirm Booking"
          style={{borderRadius: 50, marginHorizontal: 20, elevation: 4}}
        />
      </View>
      <Toast
        config={toastConfig}
        position="bottom"
        // bottomOffset={30}
      />
      <Loader loading={loading} />
    </ImageBackground>
  );
};

export default BookAppointmentDetailReview;

const styles = StyleSheet.create({
  container: {
    height: '100%',
    justifyContent: 'flex-start',
    // backgroundColor: '#fff',
    alignItems: 'center',
  },
  detailsContainer: {
    marginTop: responsiveHeight(2),
  },
  backButton: {
    marginLeft: responsiveWidth(5),
    marginTop: responsiveHeight(2),
  },
  heading: {
    fontSize: responsiveFontSize(2),
    marginLeft: 10,
    fontWeight: 'bold',
    color: Colors.Dark,
  },
  header: {
    alignItems: 'flex-start',
  },
  buttonBottom: {
    position: 'absolute',
    bottom: 0,
    paddingBottom: getBottomSpace() + 16,
    paddingTop: 13,
    width: width,
    paddingHorizontal: 24,
  },
  textBottom: {
    // ...Theme.flexRowCenter,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: 12,
  },
  mainHeading: {
    fontSize: responsiveFontSize(3),
    color: Colors.Dark,
    fontWeight: 'bold',
    marginVertical: responsiveHeight(1),
  },
  detailHeading: {
    fontSize: responsiveFontSize(1.6),
    color: Colors.Red,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  bookingDetails: {
    marginLeft: 3,
  },
  labelDetails: {
    fontSize: responsiveFontSize(2),
    marginVertical: responsiveHeight(1),
    color: Colors.secondary,
    fontWeight: 'bold',
  },
  bookingDetailsContainer: {
    width: responsiveWidth(90),
    backgroundColor: '#fff',
    elevation: 4,
    borderRadius: 4,
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(2),
  },
  label: {
    fontSize: 13,
    marginLeft: 10,
    color: Colors.Gray,
    textTransform: 'capitalize',
    width: '100%',
  },
  imageStyleContainer: {
    borderWidth: 2,
    borderColor: Colors.borderColor,
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    borderRadius: responsiveWidth(10),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  imageStyle: {
    height: responsiveWidth(20),
    width: responsiveWidth(20),
    borderRadius: responsiveWidth(20),
  },
});
