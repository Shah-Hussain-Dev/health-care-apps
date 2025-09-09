import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AvatarComponent from 'components/Avatar/AvatarComponent';
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import Fonts from 'configs/Fonts';
import moment from 'moment';
import { StackNavigation } from 'navigation';
import React, { useCallback, useState } from 'react';
import {  StyleSheet, Text, Pressable, View } from 'react-native';
import { CalendarDaysIcon, ClockIcon } from 'react-native-heroicons/outline';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons'
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Message from 'react-native-vector-icons/AntDesign';
import PhoneIcon from 'react-native-vector-icons/FontAwesome';
import VideoCall from 'react-native-vector-icons/FontAwesome6';
import { AppointmentType } from 'type/appointment';
import { apiCallWithHeader } from 'utils/api/apiCall';
import { getCurrentUser } from 'utils/localStorage/asynStorage';
import { formatTimeToAMPM } from 'utils/time/formatTime';
import { useTheme } from 'configs/theme/ThemeProvider';
type Props = {};

const UpComingAppointment = (props: Props) => {
  const {navigate} = useNavigation<StackNavigation>();
  const [appointment, setAppointment] = useState<AppointmentType>();
  const [loading, setLoading] = useState(false);
  const {theme} = useTheme();
  const getAllAppointments = async () => {
    setLoading(true);
    try {
      const user = await getCurrentUser();
      const res = await apiCallWithHeader('patients/appointments', 'POST', {
        id: user?.profile_id,
      });
      // console.log("appointmentsData",res?.data?.profiles[0])
      // let filterAppointment = res?.data?.appointments.filter()
      const appointmentsData = res?.data?.profiles
   
    // .filter(item => item.appointment_status ==="upcoming");
        setAppointment(res?.data?.profiles[0]);
      
    } catch (error) {
      if (error.response && error.response.status) {
        console.error('appointments -- err:', error.response.data);
        console.error('appointments message error:', error.response.data.message);
        // Handle unauthorized access error
      }
    } finally {
      setLoading(false);
    }
  };
  
  useFocusEffect(
    useCallback(() => {
      getAllAppointments();
    }, []),
  );
  


  // console.log("Appointment data received",appointment)


  if (!appointment) {
    return <View></View>;
  } else {
    return (
      <View
        className="my-4 mx-4">
         <View className="flex-row  justify-between items-center ">
        <View className="flex-row gap-2 items-center  ">
          <CustomText
            fontWeight='semibold'

            style={{
              
              fontSize: responsiveFontSize(2),
              color:theme.headingText
            }}>
           Upcoming Appointment
          </CustomText>
        </View>

        <Pressable  onPress={() => navigate('AllConsultations')} className='flex-row items-center gap-1'>
          <CustomText  style={{color:Colors.BlueCrayola,fontSize:responsiveFontSize(1.5),lineHeight:responsiveFontSize(2)}}>
            See All
          </CustomText>
          <Ionicons name='chevron-forward-circle' color={Colors.BlueCrayola} size={responsiveFontSize(2.5)}/>
        </Pressable>
      </View>
      
        <LinearGradient
          colors={['#007BFF', '#00BFFF']}
          className="px-3 py-3 rounded-xl mt-2 "
          style={{
            shadowColor: 'rgba(0, 0, 0, 0.6)',
            shadowOffset: {
              width: 0,
              height: 13,
            },
            shadowOpacity: 0.55,
            shadowRadius: 14.86,
            elevation: 18,
          }}

         >
            <Pressable >
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center justify-center  ">
             
              {appointment?.appointment?.doctor?.profile_pic!== null  ?  
             ( <View  style={{marginTop:10,}}>
              <AvatarComponent 
                      imageSource={{uri:appointment?.appointment?.doctor?.profile_pic}}
                      size={responsiveWidth(18)}
                      borderColor={Colors.borderColor}
                      borderWidth={2}
                      
                    />
             </View>)
                   : (
                    <AvatarComponent borderRadius={50} name={appointment?.appointment?.doctor?.name?.split('. ')[1]} textColor={Colors.White} backgroundColor={Colors.DarkJungleGreenOpacity}  size={responsiveWidth(18)} />
                  )}
              <View className='pl-4 '>
                <CustomText
                fontWeight='semibold'
                  className="text-white text-base "
                  style={{
                   
                    fontSize: responsiveFontSize(2),
                  }}>
                   {appointment?.appointment?.doctor?.name} 
                </CustomText>
                <CustomText
                  className="text-white text-base "
                  style={{
                   
                    fontSize: responsiveFontSize(1.5),
                  }}>
                    {appointment?.appointment?.doctor?.expertise}
                </CustomText>
                <CustomText
                  className="text-slate-200 text-base "
                  style={{
                    fontSize: responsiveFontSize(1.5),
                  }}>
               Patient: {appointment?.appointment?.patient_name}
                </CustomText>
                {/* <CustomText
                  className="text-slate-200 border border-slate-200 rounded-md p-1   text-center text-base "
                  style={{
                    fontSize: responsiveFontSize(1.5),
                    // lineHeight: responsiveFontSize(1.5),
                    textAlign:'center',
                    width:100
                  }}>
               Join Now
                </CustomText> */}
               
               
              </View>
            </View>
            <View style={{backgroundColor:Colors.DarkJungleGreenOpacity,padding:15,borderRadius:50,marginRight:5}}>
            <Ionicons name="videocam-outline" size={20} color={Colors.White} />
            </View>
            
          </View>
          <View className="bg-black/10 rounded-lg py-1  px-3 flex-row justify-around items-center mt-3">
            <View className="flex-row gap-1  items-center">
              <CalendarDaysIcon size={20} color={'white'} />
              <CustomText
                className="text-white  font-bold"
                style={{
                  fontSize: responsiveFontSize(1.5),
                
                }}>
                  {
                    moment( appointment?.appointment?.date).format('DD MMM YYYY') || ''
                  }
              
              </CustomText>
            </View>
            <Text className="font-semibold  text-white text-2xl ">|</Text>
            <View className="flex-row gap-2 items-center">
              <ClockIcon size={20} color={'white'} />
              <Text
                className="text-white  font-bold"
                style={{
                  fontSize: responsiveFontSize(1.5),
                  fontFamily: Fonts.Regular,
                }}>
                  {
                  appointment?.appointment?.start_time
                  }
              
              </Text>
            </View>
          </View>
         
            </Pressable>
        </LinearGradient>
      </View>
    );
  }
};

export default UpComingAppointment;

const styles = StyleSheet.create({});
