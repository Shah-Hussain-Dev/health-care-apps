import { useNavigation } from '@react-navigation/native';
import { Colors } from 'configs';
import moment from 'moment';
import { StackNavigation } from 'navigation';

import React, { memo, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Linking,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { AppointmentType } from 'type/appointment';


// import ZIM from 'zego-zim-react-native';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import { CustomText } from 'components/Text/CustomText';
import { useTheme } from 'configs/theme/ThemeProvider';
import Ionicons from 'react-native-vector-icons/Ionicons';
interface Appointment {
  data: AppointmentType;
  type: string;
  resultData: AppointmentType[];
}

const AppointmentCard = ({type, data, resultData}: Appointment) => {
  const {navigate, goBack} = useNavigation<StackNavigation>();
  const [showButtons, setShowButtons] = useState<boolean>(false);
  const {theme,isDarkMode} = useTheme();
  const doctor = data?.appointment?.doctor;

  function getUpcomingUsers(appointments: AppointmentType[]) {
    const currentTime = moment();
    const upcomingAppointments = appointments.filter(appointment => {
      const appointmentTime = moment(appointment.date);
      const timeDiff = appointmentTime.diff(currentTime, 'minutes');
      return timeDiff >= 0 && timeDiff <= 2;
    });

    const upcomingUsers = upcomingAppointments.map(appointment => {
      const {id, name} = appointment?.userData;
      return {id, name};
    });

    return upcomingUsers.length > 0 ? upcomingUsers[0] : null;
  }

  const upcomingUserData = useMemo(() => {
    return getUpcomingUsers(resultData);
  }, [resultData]);

  useEffect(() => {
    const checkAppointmentTime = () => {
      const appointmentDateTime = new Date(
        `${data?.appointment.date}T${data?.appointment.start_time}:00`,
      );
      const currentDateTime = new Date();

      const timeDifference =
        appointmentDateTime.getTime() - currentDateTime.getTime();
      if (timeDifference > 0 && timeDifference <= 3 * 60 * 1000) {
        Alert.alert('Reminder', 'Your appointment is in 2 minutes!');
        setShowButtons(true);
      }

    };

    checkAppointmentTime();

    const intervalId = setInterval(checkAppointmentTime, 60 * 1000);

    return () => clearInterval(intervalId);
  }, [data?.appointment.start_time, data?.appointment.date]);

  const handleCancelAppointment = (type: string) => {
    if (type === 'cancelled') {
      navigate('CancelAppointment', {id: data?.appointment.id});
    }
  };

  async function openWhatsAppOrPlayStore(phoneNumber = '+918726248405') {
    // Create a WhatsApp link with the phone number
    const whatsappLink = `https://wa.me/${phoneNumber}`;

    try {
      // Check if the WhatsApp link can be opened
      const canOpenWhatsApp = await Linking.canOpenURL(whatsappLink);

      if (canOpenWhatsApp) {
        // If WhatsApp is available, open it
        await Linking.openURL(whatsappLink);
      } else {
        // If WhatsApp is not available, redirect to the Play Store
        const playStoreLink =
          'https://play.google.com/store/apps/details?id=com.whatsapp';
        await Linking.openURL(playStoreLink);
      }
    } catch (error) {
      // console.log('Error opening URL', error);
    }
  }
  const onPressMobileNumberClick = (number = '+918726248405') => {
    let phoneNumber = '+918726248405';
    if (Platform.OS === 'android') {
      phoneNumber = `tel:${number}`;
    } else {
      phoneNumber = `telprompt:${number}`;
    }

    Linking.openURL(phoneNumber);
  };
  const renderButton = (type: string) => {
    return (
      <View
        className={
          (type === 'cancelled'
            ? ' border-red-500 '
            : type === 'completed'
            ? ' border-emerald-500  '
            : ' border-blue-500 ')+'rounded-full px-4  border '

        }
        style={{paddingVertical:2}}
        >
        <CustomText
          className={
            type === 'cancelled'
              ? 'text-red-500'
              : type === 'completed'
              ? 'text-emerald-500'
              : 'text-blue-500'
          }
          style={{fontSize: responsiveFontSize(1.3),textTransform:'capitalize'}}>
          {data?.appointment.status}
        </CustomText>
      </View>
    );
  };

  function extractIdentifier(url: string) {
    const match = url.match(/\/([^\/]+)$/);
    return match ? match[1] : null;
  }

  let roomID = extractIdentifier(data?.appointment?.meet_link);
  return (
    <View
      className={`px-4 py-3 ${isDarkMode ? 'bg-dark_background':'bg-white/60'}  rounded-lg mb-4 flex-1`}
      style={{
        width: responsiveWidth(90),
      }}>

        <View className="flex-row  items-center justify-between">
          <View className={`flex-row items-center gap-x-1  rounded-full px-2 py-1 ${isDarkMode ? 'bg-black/30':'bg-white/40'}`}>
          <Ionicons name='calendar-outline' color={theme.subText} size={13}/>
            <CustomText
              style={{
                fontSize: responsiveFontSize(1.4),
                color: theme.subText,
                lineHeight: responsiveFontSize(1.9),
              }}>
              {moment(data?.appointment?.date).format('ddd, D MMM YYYY')}
            </CustomText>
          </View>
          <View className={`flex-row items-center gap-x-1  rounded-full px-2 py-1 ${isDarkMode ? 'bg-black/30':'bg-white/40'}`}>
          <Ionicons name='time-outline' color={theme.subText} size={15}/>
            <CustomText
             
              style={{
                lineHeight: responsiveFontSize(1.9),
                fontSize: responsiveFontSize(1.4),
                color:theme.subText
              }}>
            {data?.appointment?.start_time} - {data?.appointment?.end_time}
            </CustomText>
          </View>
        </View>
     
      {type !== 'cancelled' ? (
        <View
          className="h-[1px]  mt-2"
          style={{backgroundColor: theme.borderColor}}
        />
      ) : null}
      <View className="py-3 flex-row justify-between ">
        <View
          className="flex-row items-stretch  "
          style={{width: responsiveWidth(67)}}>
          <View className="">
            {doctor.profile_pic ? (
              <AvatarComponent
                imageSource={{uri: doctor.profile_pic}} // Provide the image source here
                size={responsiveWidth(25)}
              />
            ) : (
              <AvatarComponent
                name={doctor?.first_name}
                size={responsiveWidth(25)}
                borderColor={theme.borderColor}
                borderRadius={responsiveWidth(13)}
                textColor={Colors.White}
                backgroundColor={isDarkMode ? Colors.BlackOpacity:Colors.WhiteOpacity}
                style={{backgroundColor:Colors.primary}}
              />
            )}
          </View>
          <View className=" ml-3 flex-1">
            <CustomText
              variant="normal"
              fontWeight="semibold"
              style={{
                fontSize: responsiveFontSize(1.8),
                color: theme.headingText,
              }}>
              {doctor?.name}
            </CustomText>
           
            <View>
              <CustomText
                className="  mt-1"
                style={{
                  color: theme.subText,
                  fontSize: responsiveFontSize(1.4),
                }}>
                {data?.appointment.doctor.expertise}
              </CustomText>
            </View>
            <View>
              <CustomText
                style={{
                  color: theme.subText,
                  fontSize: responsiveFontSize(1.4),
                }}>
                {data?.appointment.patient_name}
              </CustomText>
            </View>
            <View className="flex-row items-center mt-1">
              {renderButton(data?.appointment.status)}
            </View>
          </View>
        </View>
      </View>
      <View className="h-[1px]  mb-2" style={{backgroundColor: theme.borderColor}} />

      <View className="flex-row justify-center items-center gap-x-2 ">
        {type === 'upcoming' && (
          <>
            <TouchableOpacity
              className=" flex-1 py-2 px-2 justify-center items-center rounded-full"
              style={{borderWidth: 1,borderColor:Colors.RedNeonFuchsiaOpacity,}}
              onPress={() => handleCancelAppointment('cancelled')}>
              <CustomText
                className=" "
                style={{
                  fontSize: responsiveFontSize(1.8),
                  color:Colors.Red
                }}>
                {type === 'upcoming' && 'Cancel'}
              </CustomText>
            </TouchableOpacity>
            {showButtons && (
              <TouchableOpacity
                className="border-slate-200 ml-3 flex-1 py-2 px-2 justify-center items-center rounded-full"
                style={{
                  borderWidth: 1,
                  borderColor: Colors.primary,
                  backgroundColor: Colors.primary,
                }}
                onPress={() => navigate('TeleConsultation', {room: roomID})}>
                <CustomText
                  className=""
                  style={{
                    color: Colors.White,
                    fontSize: responsiveFontSize(1.8),
                  }}>
                  Join Now
                </CustomText>
              </TouchableOpacity>
            )}
          </>
        )}
        {type === 'cancelled' ? (
          <View className="flex-row  items-center justify-end">
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default memo(AppointmentCard);

const styles = StyleSheet.create({
  itemContainer: {
    elevation: 5,
    shadowColor: '#52006A',
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: responsiveWidth(3),
    marginVertical: 10,
    alignItems: 'center',
    paddingVertical: 10,
    height: 'auto',
    alignSelf: 'center',
  },
  shadowProp: {
    shadowColor: '#171717',
    shadowOffset: {width: -2, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  videoCall: {
    backgroundColor: Colors.lightPrimary,
    padding: 5,
    borderRadius: 50,
    marginLeft: 'auto',
    position: 'absolute',
    top: 8,
    right: 10,
  },
  image: {
    width: responsiveWidth(18),
    height: responsiveWidth(18),
    borderRadius: responsiveWidth(10),
  },
  profile: {
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(20),
    height: responsiveWidth(20),
    borderWidth: 2,
    borderColor: Colors.borderColor,
    borderRadius: responsiveWidth(40),
  },
  name: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    color: Colors.DarkNavy,
  },

  flex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  details: {
    marginLeft: responsiveWidth(3),
  },
  time: {
    fontSize: 12,
    textAlign: 'center',
  },
  date: {
    fontSize: 11,
    marginHorizontal: 4,
    textAlign: 'center',
    color: Colors.DarkNavy,
    fontWeight: 'bold',
  },
  timeContainer: {
    flexDirection: 'row',
    padding: 2,
    alignItems: 'center',
  },
});
