import React, {memo} from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
} from 'react-native';
import {Colors} from 'configs';

import {ICON} from 'images/Icon';
import Layout from 'elements/Layout/Layout';
import {AVATAR} from 'images/Avatar';
import Fonts from 'configs/Fonts';
import {ClockIcon, HeartIcon} from 'react-native-heroicons/outline';
import {UserGroupIcon} from 'react-native-heroicons/outline';
import {
  BriefcaseIcon,
  ChatBubbleLeftEllipsisIcon,
  CheckBadgeIcon,
  ChevronLeftIcon,
  StarIcon,
} from 'react-native-heroicons/solid';
import {DoctorList, schedules} from 'utils/types/doctorListTypes';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Clock from 'react-native-vector-icons/AntDesign';
import moment from 'moment';
import {InfoType} from 'container/DoctorProfile';
import { useTheme } from 'configs/theme/ThemeProvider';
import { CustomText } from 'components/Text/CustomText';
type ProfileType = {
  doctorProfile: DoctorList;
  // info:InfoType[]
};
export const info = [
  {
    title: 'patients',
    value: '100+',
    icon: <UserGroupIcon size={30} color={Colors.primary} />,
  },
  {
    title: 'experience',
    value: '10+',
    icon: <BriefcaseIcon size={30} color={Colors.primary} />,
  },
  {
    title: 'rating',
    value: '4.8',
    icon: <StarIcon size={30} color={Colors.primary} />,
  },
  {
    title: 'reviews',
    value: '2,445',
    icon: <ChatBubbleLeftEllipsisIcon size={30} color={Colors.primary} />,
  },
];

const ProfileDoctor = memo(({doctorProfile}: ProfileType|any) => {
  const {theme} = useTheme();
  return (
    <View className="mt-2 ">
      <TouchableOpacity
        className={` shadow-black/40 justify-center   mb-4 mt-3  items-center  w-[91%] self-center rounded-2xl py-2 px-3 `}
        activeOpacity={0.54}
        style={{height: responsiveHeight(18),borderWidth:1,borderColor:theme.borderTransparent,backgroundColor:theme.glassBackground}}>
        <View className="flex-row flex-1 ">
          <View
            className="mt-1   bg-blue-100  rounded-lg"
            style={{height: responsiveHeight(15), width: responsiveWidth(22)}}>
            {/* Image */}
            {doctorProfile?.profile_pic ? (
              <Image
                source={{uri: doctorProfile?.profile_pic}}
                className="w-full h-full  rounded-lg "
                resizeMode="cover"
              />
            ) : (
              <Image
                // source={
                //   doctorProfile?.doctor_user?.gender === 0
                //     ? AVATAR.doctorMale
                //     : AVATAR.doctorFemale
                // }
                className="w-full h-full"
                resizeMode="contain"
              />
            )}

            {doctorProfile?.available ? (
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
          <View className="flex-1">
            <View className="ml-4 mt-1">
              <View className="flex-row items-center">
                <CustomText
                fontWeight='semibold'
                  style={{
                    color: theme.headingText,
                    fontSize: responsiveFontSize(1.8),
                    textTransform: 'capitalize',
                  }}>
                  {doctorProfile?.name}
                </CustomText>
              </View>
              
              <CustomText
                style={{
                  color: theme.subText,
             
                  fontSize: responsiveFontSize(1.6),
                }}>
                {doctorProfile?.expertise}
              </CustomText>
            
            <CustomText
              
              style={{
                color:theme.subText,
                fontSize: responsiveFontSize(1.6),
              }}>

                {
                    doctorProfile?.available_time
                }
            </CustomText>
            <CustomText
                style={{
                  color:theme.subText,
             
                  fontSize: responsiveFontSize(1.6),
                  // marginVertical: 4,
                  
                }}>
                {doctorProfile?.experience} Years Experience
              </CustomText>
            <View className="  flex-row items-center  justify-start rounded-full">
              <CheckBadgeIcon size={15} color={Colors.BlueCrayola} />
              <CustomText 
                  style={{
                    color: Colors.BlueCrayola,
                    marginLeft: 3,
                    fontSize: responsiveFontSize(1.4),

                  }}>
                  Verified
                </CustomText>
            </View>
            </View>
          
          
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
});

export default ProfileDoctor;

const styles = StyleSheet.create({});
