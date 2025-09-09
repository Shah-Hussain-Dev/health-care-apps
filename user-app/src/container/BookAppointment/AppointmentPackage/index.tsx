import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useLayoutEffect, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import PhoneIcon from 'react-native-vector-icons/FontAwesome';
// import Circle from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import VideoCall from 'react-native-vector-icons/FontAwesome6';
import Message from 'react-native-vector-icons/AntDesign';
import {Colors, Routes} from 'configs';

import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import Fonts from 'configs/Fonts';
import {
  getToastConfig,
  showNotification,
} from 'utils/toastNotification/notifications';
import Toast from 'react-native-toast-message';
import { useAppointment } from 'hooks/useAppointment';
import { RootState } from 'redux/store/store';
import { useSelector } from 'react-redux';
import { StackNavigation } from 'navigation';
// doctor_id: doctor.id,
//         date: formattedDate,
//         start_time: selectedTime,
//         end_time: formattedResultTime,
const toastConfig = getToastConfig();
const AppointmentPackage = () => {
  const [selectPackage, setSelectPackage] = useState<string>('');
  const {setOptions, navigate} = useNavigation<StackNavigation>();
  const {params} = useRoute();
  const formData = useSelector((state: RootState) => state.appointment.formData);

  const { handleAppointment } = useAppointment();
  const packageType = [
    {
      title: 'Messaging',
      subTitle: 'Chat with Doctor',
      icon: <Message name="message1" size={25} color={Colors.primary} />,
    },
    {
      title: 'Voice Call',
      subTitle: 'Voice call with Doctor',
      icon: <PhoneIcon name="phone" size={25} color={Colors.primary} />,
    },
    {
      title: 'Video Call',
      subTitle: 'Video call with Doctor',
      icon: <VideoCall name="video" size={25} color={Colors.primary} />,
    },
  ];

  const OnNextToAppoinmentDetails = () => {
    if (!selectPackage) {
      showNotification('error', 'Error', 'Please Select Appointment type.');
    } else {
      // const paramsData = {
      //   doctor_id: params?.doctor_id,
      //   opd_date: params?.date,
      //   time: params?.start_time,
      //   appointment_type: selectPackage,
      // };
      handleAppointment({appointment_type:selectPackage})
      // navigate(Routes.BookAppointmentDetail, {...paramsData});
      navigate('BookAppointmentDetail');
    }
  };
  useLayoutEffect(() => {
    setOptions({
      title: null,
      headerStyle: {
        shadowColor: 'transparent',
        elevation: 0,
      },
      headerBackground: () => (
        <View style={{flex: 1, backgroundColor: '#fff',elevation:5}} />
      ),
      headerLeft: () => (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ButtonIconHeader marginLeft={15} title="Choose Appointment Type" />
        </View>
      ),
    });
  });

  return (
    <>
      <ScrollView
        className="flex-1 pt-4 bg-white "
        showsVerticalScrollIndicator={false}>
        <View className="mt-4  items-center  w-full">
          {packageType?.map((item, index) => (
            <Pressable
              onPress={() => setSelectPackage(item.title)}
              key={index}
              className="w-[92%] mb-3  justify-between  py-3 rounded-md   flex-row items-center px-3"
              style={{borderWidth: 1, borderColor: Colors.borderColor}}>
              <View className="flex-row items-center gap-3">
                <View
                  key={index}
                  className="  bg-blue-100 justify-center self-center items-center rounded-full"
                  style={{
                    height: responsiveWidth(16),
                    width: responsiveWidth(16),
                  }}>
                  {item.icon}
                </View>
                <View>
                  <Text
                    className="text-slate-700 "
                    style={{
                      fontFamily: Fonts.Regular,
                      fontSize: responsiveFontSize(1.9),
                      lineHeight: responsiveFontSize(2.5),
                    }}>
                    {item.title}
                  </Text>
                  <Text
                    className="text-slate-400 "
                    style={{
                      fontFamily: Fonts.Regular,
                      fontSize: responsiveFontSize(1.4),
                      lineHeight: responsiveFontSize(2),
                    }}>
                    {item.subTitle}
                  </Text>
                </View>
              </View>
              <View>
                {item.title !== selectPackage ? (
                  <MaterialIcons
                    name="radio-button-off"
                    size={24}
                    color={Colors.borderColor}
                  />
                ) : (
                  <MaterialIcons
                    name="radio-button-on"
                    size={24}
                    color={Colors.primary}
                  />
                )}
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
      <View
        className="h-20 justify-center  bg-white "
        style={{
          borderTopColor: Colors.borderColor,
          borderTopEndRadius: 10,
          borderTopStartRadius: 10,
          borderWidth: 1,
          borderColor: Colors.borderColor,
        }}>
        <ButtonLinear
          onPress={OnNextToAppoinmentDetails}
          white
          title="Continue"
          style={{borderRadius: 50, marginHorizontal: 20, elevation: 4}}
        />
      </View>
      <Toast config={toastConfig} position="bottom" />
    </>
  );
};

export default AppointmentPackage;


