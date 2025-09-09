import {Colors, Routes} from 'configs';
import React, {memo, useCallback, useState} from 'react';
import {View, StyleSheet, Image, TouchableOpacity, Pressable} from 'react-native';
import Text from 'elements/Text';
import Theme from 'style/Theme';
import {ICON} from 'images/Icon';

import scale from 'utils/scale';
import {useNavigation} from '@react-navigation/native';


import {CalendarDaysIcon, ClockIcon, HeartIcon} from 'react-native-heroicons/outline';
import {AVATAR} from 'images/Avatar';
import {CheckBadgeIcon} from 'react-native-heroicons/solid';
import Fonts from 'configs/Fonts';
import {IMAGE} from 'images/Image';
import {responsiveFontSize, responsiveWidth} from 'react-native-responsive-dimensions';
import {DoctorList} from 'utils/types/doctorListTypes';
import moment from 'moment';
import { DoctorListProps } from 'components/DoctorProfile/DoctorsList';
import { StackNavigation } from 'navigation';
import { useTheme } from 'configs/theme/ThemeProvider';
import { CustomText } from 'components/Text/CustomText';

export default memo(
  (
    {
      id,
  first_name,
  last_name,
  email,
  mobile,
  description,
  registration_number,
  fees,
  showButton,
  profile_picture,
  languages,
  experience,
  qualifications,
  expertise,
  designation,
  address,
  name,
  profile_pic,
  available,
  available_time,
  qb_id,
  qb_login,
  qb_password,
    }: DoctorListProps) => {
    const {navigate} = useNavigation<StackNavigation>();
    const [loading, setLoading] = useState(false);

    const _onPress = useCallback(() => {
      const doctor ={
        id,
    first_name,
    last_name,
    email,
    mobile,
    description,
    registration_number,
    fees,
    showButton,
    profile_picture,
    languages,
    experience,
    qualifications,
    expertise,
    designation,
    address,
    name,
    profile_pic,
    available,
    available_time,
    qb_id,
    qb_login,
    qb_password,
      }
      navigate("DoctorProfile", {...doctor});
    }, []);

    const {theme} = useTheme();
    
    return (
      <Pressable
        className={` my-2  self-center  rounded-2xl   py-3 px-3 `}
        onPress={_onPress}
        // style={{borderWidth:1,borderColor:theme.borderColor}}
       >
        <View className="flex-row flex-1">
          <View className="w-[80px]  h-[100%] mb-3 bg-blue-100  rounded-lg ">
            {/* Image */}
            {profile_pic ? (
              <Image
                source={{uri: profile_pic}}
                className="w-full h-full  rounded-lg "
                resizeMode="cover"
              />
            ) : (
              <Image
                // source={
                //   doctor_user?.gender === 0
                //     ? AVATAR.doctorMale
                //     : AVATAR.doctorFemale
                // }
                className="w-full h-full"
                resizeMode="contain"
              />
            )}
            {available ? (
              <Image
                source={ICON.online}
                className="absolute top-0 -right-1 h-5"
              />
            ) : (
              <View
                className="absolute top-1 right-1 h-4 w-4 rounded-full bg-red-500 border-white "
                style={{borderWidth: 2}}></View>
            )}
          </View>
          <View className=" " style={{width:responsiveWidth(50)}}>
            <View className="flex-row items-center justify-between mt-1">
              <View className={`py-1 px-2 flex-row items-center ml-2 rounded-full`} style={{ backgroundColor:theme.borderColor}}>
                <CheckBadgeIcon size={12} color={theme.text} />
                <View>
                  <Text
                    style={{
                      color: theme.text,
                      fontWeight: 'bold',
                      marginLeft: 3,
                      fontSize: 8,
                    }}>
                    Professional Doctor
                  </Text>
                </View>
              </View>
              {/* <HeartIcon
                size={24}
                color={Colors.borderColor}
                style={{marginLeft: 10}}
              /> */}
            </View>
            <View className="ml-3 mt-1">
              <CustomText
                style={{
                  color: theme.text,
                  
                  fontSize: responsiveFontSize(1.8),
                  textTransform: 'capitalize',
                }}>
                 {first_name + ' ' + last_name}
              </CustomText>
              <CustomText
                style={{
                  color: theme.text,
                  fontSize: responsiveFontSize(1.6),
                }}>
                {expertise}
              </CustomText>
             <View className='flex-row  items-center  gap-x-1'>
              <ClockIcon size={19} color={Colors.Gray}/>
             <Text
                style={{
                  color: Colors.Gray,
                  fontFamily: Fonts.SemiBold,
                  fontSize: responsiveFontSize(1.5),
                  paddingTop:3
                }}>
                {
                  available_time
                }
              </Text>
             </View>
            </View>
          </View>
        </View>
        {/* <TouchableOpacity onPress={_onPress} className="bg-blue-200 py-2 px-2 justify-center items-center  rounded-lg">
          <Text
            style={{
              color: Colors.BlueCrayola,
              fontWeight: 'bold',
              fontFamily: Fonts.SemiBold,
              fontSize: responsiveFontSize(1.7)
            }}>
            Make Appointment
          </Text>
        </TouchableOpacity> */}
      </Pressable>
    );
  },
);

