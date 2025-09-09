import React, {memo, useEffect, useLayoutEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  Alert,
  Text,
  Image,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import CrossIcon from 'react-native-vector-icons/Entypo';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import {useNavigation, useRoute} from '@react-navigation/native';
import {Colors, Routes} from 'configs';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import moment from 'moment';
import {apiCallWithHeader} from 'utils/api/apiCall';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import MiniLoader from 'components/Loader/MiniLoader';
import {ICON} from 'images/Icon';
import ProfileDoctor, {info} from 'components/DoctorProfile/ProfileDoctor';
import Fonts from 'configs/Fonts';
import axios from 'axios';
import {DOCTOR_SLOTS} from 'configs/Const';
import {
  getToastConfig,
  showNotification,
  toastContainerError,
  toastContainerSuccess,
  toastError,
  toastMsg1,
  toastSuccess,
} from 'utils/toastNotification/notifications';
import Toast from 'react-native-toast-message';
import {useAppointment} from 'hooks/useAppointment';
import {StackNavigation} from 'navigation';
import useCustomHeader from 'hooks/useCustomHeader';
import { CustomText } from 'components/Text/CustomText';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import Header from 'components/Header/Header';
import { getStatusBarHeightForAll } from 'style/Theme';
type WeekDaysType = {
  day: string;
  date: string;
};


type SlotType = {
  slots_time: string;
  status: boolean;
}
type Slots = {
  slots: SlotType[];
}

const toastConfig = getToastConfig();
export default memo(() => {
  const {navigate, setOptions} = useNavigation<StackNavigation>();
  const route = useRoute();
  const {handleAppointment} = useAppointment();
  const doctor = route.params?.doctor;
  const [selectedDate, setSelectedDate] = useState<any>({
    day: 'Today',
    date: moment().format('D MMM'),
  });
  const [selectedTime, setSelectedTime] = useState<any>();
  const [selectedSlot, setSelectedSlot] = useState(null);
  const {theme,isDarkMode} = useTheme();
  const [timeSlots, setTimeSlots] = useState<Slots>();
  const [loading, setLoading] = useState(false);
  const [isSelectedDay, setIsSelectedDay] = useState(false);
  const [weekDays, setWeekDays] = useState<WeekDaysType[]>([]);
  useCustomHeader('Book Appointment');
  const onContinue = () => {
    // format date for paylaod
    const currentYear = moment().year();
    const parsedDate = moment(
      `${selectedDate.date} ${currentYear}`,
      'D MMM YYYY',
    );
    const formattedDate = parsedDate.format('YYYY-MM-DD');

    if (formattedDate && selectedTime) {
      let routeName = Routes.SelectAppointmentPackage;
      navigate('BookAppointmentDetail');
      handleAppointment({
        doctor_id: doctor?.id,
        date: formattedDate,
        time: selectedTime,
      });
    } else {
      showNotification('error', 'Error', '  Appointment time is required.');
    }
  };

  const handleSlotSelect = async (item: any) => {
    setSelectedDate(item);
  };

  const selectTimeSlot = (time: string) => {
    setSelectedTime(time);
  };

  function generateWeekdaysWithShortFormat() {
    const currentDate = moment();
    const currentDayOfWeek = currentDate.day();
    const weekdaysArray = [];
    for (var i = 0; i < 7; i++) {
      // Format the current date in the desired format
      const formattedDate = currentDate.format('D MMM');
      // Get the short form of the day name
      const shortDayName = currentDate.format('ddd');
      // Determine if the current day is "Today" or the actual day name
      const dayName = i === 0 ? 'Today' : shortDayName;
      // Add the current day to the array in the specified format
      weekdaysArray.push({
        day: dayName,
        date: formattedDate,
      });
      // Move to the next day
      currentDate.add(1, 'days');
    }
    setWeekDays(weekdaysArray);
  }
  const getSlots = async () => {
    setLoading(true);
    const payload = {
      doctor_id: doctor?.id,
      date: moment(selectedDate.date, 'D MMM').format('YYYY-MM-DD'),
    };

    try {
      const res = await apiCallWithHeader(
        'patients/doctor_slots_grouped',
        'POST',
        payload,
      );
      setTimeSlots(res?.data);
    } catch (error) {
      console.log('Error fetching slots', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateWeekdaysWithShortFormat();
  }, []);

  useEffect(() => {
    getSlots();
  }, [selectedDate]);

  return (
    <ImageBackground
    blurRadius={10}
    source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1} style={styles.container}>
     <Header style={{marginLeft:20,marginTop:responsiveHeight(4)}}  title='Appointment Date' tintColor={theme.text} titleColor={theme.text} borderColor={theme.text} />
      
        <ProfileDoctor doctorProfile={doctor} />
    
      <ScrollView showsVerticalScrollIndicator={false}>
                {/* <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{borderRadius: 20}}
          contentContainerStyle={{
            alignItems: 'center',
            flex: 1,
            paddingHorizontal: 20,
            backgroundColor: 'transparent',
            paddingTop: 10,
          }}>
          {info.map((item, index) => (
            <TouchableOpacity key={index} className="flex-1 mx-1">
              <View
                key={index}
                className={` mb-2  justify-center self-center items-center rounded-full ${theme.bgClass}`}
                style={{
                  height: responsiveWidth(16),
                  width: responsiveWidth(16),
                }}>
                {item.icon}
              </View>
              <Text
                className="text-center   text-slate-700 "
                style={{
                  fontFamily: Fonts.SemiBold,
                  fontSize: responsiveFontSize(1.8),
                }}>
                {item.value}
              </Text>
              <Text
                className="text-center mb-4  text-slate-500 "
                style={{
                  fontFamily: Fonts.Regular,
                  fontSize: responsiveFontSize(1.4),
                }}>
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView> */}

        <View>
          <View className="px-4 mb-2 ">
            <CustomText
              fontWeight='semibold'
              style={{
                color:theme.headingText,
                fontSize: responsiveFontSize(2),
              }}>
              Day
            </CustomText>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-3 justify-around px-4 pb-4">
              {weekDays &&
                weekDays?.map((item, index) => (
                  <TouchableOpacity
                    
                    onPress={() => handleSlotSelect(item)}
                    key={index}
                    style={[
                      {
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingHorizontal: responsiveWidth(6),
                        paddingVertical: 5,
                        borderRadius:5,
                        borderWidth: 1,
                        borderColor: theme.borderTransparent,
                        backgroundColor:theme.glassBackground
                      },
                      selectedDate.date === 'Today' && {
                        backgroundColor: Colors.primary,
                        borderWidth: 1,
                        elevation: 3,
                        borderColor: Colors.primary,
                      },
                      selectedDate.date === item.date && {
                        backgroundColor: Colors.primary,
                        borderWidth: 1,
                        elevation: 3,
                        borderColor: Colors.primary,
                      },
                    ]}>

                    <CustomText
                      style={[
                        {
                          fontSize: responsiveFontSize(1.5),
                          lineHeight: responsiveFontSize(2),
                          color:
                            isSelectedDay && item.day === 'Today'
                              ? Colors.WhiteSmoke
                              : theme.subText,
                        },
                        selectedDate.date === item.date
                          ? {color: Colors.WhiteSmoke}
                          : {color: Colors.Gray},
                      ]}>
                      {item.day}
                    </CustomText>
                    <CustomText
                    fontWeight='semibold'
                      style={[
                        {
                          marginTop: 3,
                          fontSize: responsiveFontSize(1.9),
                          lineHeight: responsiveFontSize(2.5),
                        },
                        selectedDate.date === 'Today' && {color: Colors.White},
                        selectedDate.date === item.date
                          ? {color: Colors.White}
                          : {color: theme.subText},
                      ]}>
                      {item.date}
                    </CustomText>
                  </TouchableOpacity>
                ))}
            </View>
          </ScrollView>
        </View>
        <View className="px-4 mb-2">
        <CustomText
              fontWeight='semibold'
              style={{
                color:theme.headingText,
                fontSize: responsiveFontSize(2),
              }}>
            Time
          </CustomText>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{marginBottom: responsiveHeight(12)}}>
            {loading ? (
              <MiniLoader />
            ) : timeSlots?.slots?.length === 0 ? (
              <View className="mx-auto">
                <CustomText
                  className="text-red-400"
                  fontWeight='semibold'
                  style={{
                    fontSize: responsiveFontSize(2),
                    lineHeight: responsiveFontSize(2.5),
                  }}>
                  Doctor not available
                </CustomText>
              </View>
            ) : (
              <View
                className="flex-row flex-wrap  gap-x-3"
                style={{
                  paddingHorizontal: 10,
                }}>
                {timeSlots?.slots?.map((item: SlotType, index: number) => {
                  // const isBooked = timeSlots?.bookedSlot?.includes(item);
                  const isBooked = item.status
                  return (
                    <TouchableOpacity
                    className={`${isBooked ? 'bg-slate-300' : theme.bgClass} `}
                      onPress={() => selectTimeSlot(item.slots_time)}
                      key={index}
                      style={[
                        {
                          justifyContent: 'center',
                          alignItems: 'center',
                          paddingHorizontal: 18,
                          paddingVertical: 8,
                          borderRadius: 50,
                          borderWidth: 1,
                          width: responsiveWidth(29),
                          borderColor: theme.borderColor,
                          marginBottom: 20,
                          // backgroundColor: isBooked
                          //   ? Colors.borderColor
                          //   : 'transparent', // Conditionally set background color
                        },
                        selectedTime === item?.slots_time && {
                          backgroundColor: Colors.primary,
                          borderColor: Colors.primary,
                        },
                      ]}
                      disabled={isBooked} // Disable the TouchableOpacity if slot is booked
                    >
                      <CustomText
                       
                        style={[
                          {
                            marginTop: 3,
                            color: isBooked ? Colors.Gray :selectedTime === item?.slots_time ? Colors.White : theme.subText,
                            fontSize: responsiveFontSize(1.9),
                            lineHeight: responsiveFontSize(2.5),
                          },
                        ]}>
                        {item.slots_time}
                      </CustomText>


                    </TouchableOpacity>
                  );
                })}

              </View>
            )}
          </View>
        </ScrollView>
      </ScrollView>
      <View
        className={`h-20 justify-center bottom-0 absolute w-full `}
        style={{
          // borderTopColor: Colors.borderColor,
          borderTopEndRadius: 10,
          borderTopStartRadius: 10,
          // borderWidth: 1,
          borderColor: theme.borderTransparent,
          backgroundColor:theme.glassBackground
        }}>
        <ButtonLinear
          onPress={onContinue}
           colors={[Colors.primary,Colors.BlueCrayola]}
          white
          title="Continue"
          style={{borderRadius: 60, marginHorizontal: 20, elevation: 4,height:55}}
        />
      </View>
      <Toast config={toastConfig} position="bottom" />
    </ImageBackground>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,

    position: 'relative',
  },
  listTime: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: '#fff',
  },
  scrollView: {
    height: 180,
    marginVertical: 18,
  },
  containerScroll: {
    paddingBottom: 160,
  },
  buttonBottom: {
    bottom: 0,
    // paddingTop: 12,
    left: 0,
    right: 0,
    position: 'absolute',
    paddingHorizontal: 24,
    paddingBottom: 15,
  },

  // ... (your existing styles)
  selectedTimeSlot: {
    backgroundColor: '#1CB01C',
    borderRadius: 4,
    elevation: 4,
  },
});
