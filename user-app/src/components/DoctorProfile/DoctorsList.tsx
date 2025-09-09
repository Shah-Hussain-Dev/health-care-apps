import {Colors, Routes} from 'configs';
import React, {memo, useCallback, useState} from 'react';
import {View, StyleSheet, Image, Pressable} from 'react-native';
import Text from 'elements/Text';
import Theme from 'style/Theme';
import {ICON} from 'images/Icon';

import scale from 'utils/scale';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from 'configs/theme/ThemeProvider';

import {CalendarDaysIcon, HeartIcon} from 'react-native-heroicons/outline';
import {AVATAR} from 'images/Avatar';
import {CheckBadgeIcon} from 'react-native-heroicons/solid';
import Fonts from 'configs/Fonts';
import {IMAGE} from 'images/Image';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {DoctorList, Schedules} from 'utils/types/doctorListTypes';
import moment from 'moment';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import {StackNavigation} from 'navigation';
import {CustomText} from 'components/Text/CustomText';
export interface DoctorListProps extends DoctorList {
  doctorDetails: DoctorList;
  showButton?: boolean;
}
export default memo(
  ({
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
    const doctor = {
      id,
      first_name,
      last_name,
      email,
      mobile,
      description,
      registration_number,
      fees,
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
    };
    const _onPress = useCallback(() => {
      navigate('SelectVisitTime', {
        doctor: doctor,
      });
    }, []);
    const onDoctorProfile = useCallback(() => {
      navigate(Routes.DoctorProfile, {...doctor});
    }, []);

    const {theme} = useTheme();
    return (
      <Pressable
        className={` w-[95%]   my-2  self-center rounded-2xl  py-3 px-3`}
        onPress={onDoctorProfile}
        style={{borderWidth:1,borderColor:theme.borderTransparent,backgroundColor:theme.glassBackground}}>
        <View className="flex-row items-stretch ">
          <View className="w-[90px] h-[110px]   mb-3 bg-blue-100 rounded-lg ">
            {/* Image */}
            {profile_pic ? (
              <Image
                source={{uri: profile_pic}}
                className="w-full h-full  rounded-lg "
                resizeMode="cover"
              />
            ) : (
              <Image
                // source={gender === 0 ? AVATAR.doctorMale : AVATAR.doctorFemale}
                source={AVATAR.doctorFemale}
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
          <View className="flex-1 ml-2">
            <View className="flex-row items-center justify-between mt-1">
              <View className="bg-blue-200 py-1 px-2 flex-row items-center ml-2 rounded-full">
                <CheckBadgeIcon size={12} color={Colors.BlueCrayola} />
                <View>
                  <CustomText
                    style={{
                      color: Colors.BlueCrayola,
                      fontWeight: 'bold',
                      marginLeft: 3,
                      fontSize: 8,
                    }}>
                    Professional Doctor
                  </CustomText>
                </View>
              </View>
              {/* <HeartIcon size={24} color={Colors.borderColor} style={{marginLeft:10}} /> */}
            </View>
            <View className="ml-3 mt-1">
              <CustomText
                style={{
                  color: theme.headingText,
                  fontSize: responsiveFontSize(1.8),
                  textTransform: 'capitalize',
                }}>
                {first_name + ' ' + last_name}
              </CustomText>
              <CustomText
                style={{
                  color:theme.subText,

                  fontSize: responsiveFontSize(1.6),
                }}>
                {expertise}
              </CustomText>
              <CustomText
                style={{
                  color: theme.subText,
                  fontSize: responsiveFontSize(1.4),
                }}>
                {available_time && available_time}
                {/* {schedule_day?.filter((item:schedules)=>item.available_on === moment().format('dddd')).map((item:schedules)=>`${moment(item.available_from, 'HH:mm:ss').format('h:mm A')} - ${moment(item.available_to, 'HH:mm:ss').format('h:mm A')}`)} */}
              </CustomText>
            </View>
          </View>
        </View>
        {showButton ? (
          <ButtonLinear
            onPress={_onPress}
            white
             colors={[Colors.primary,Colors.BlueCrayola]}
            title="Make an Appointment"
            style={{borderRadius: 25, height: 40}}
          />
        ) : null}
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  container: {},
  bookAppointmentButton: {
    paddingVertical: 8,
    backgroundColor: Colors.Malachite,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    width: 140,
    elevation: 1,
  },
  bookAppointmentText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.White,
  },
  avatar: {
    height: 68,
    width: 68,
    borderRadius: 50,
    alignSelf: 'center',
  },
  myNetwork: {
    backgroundColor: Colors.Orange,
    marginTop: 8,
    borderRadius: 2,
    paddingHorizontal: 4,
    paddingVertical: 2,
    ...Theme.center,
    ...Theme.flexRow,
  },
  statusView: {
    width: 14,
    height: 14,
    borderRadius: 14,
    shadowOffset: {width: 0, height: 5},
    shadowRadius: 10,
    shadowOpacity: 0.5,
    position: 'absolute',
    right: 10,
    ...Theme.center,
  },
  avatarView: {
    position: 'absolute',
    top: 24,
    left: 15,
  },
  circle: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
  iconStyle: {
    width: 16,
    height: 16,
  },
  verified: {
    ...Theme.flexRow,
    marginTop: 8,
    borderRadius: 2,
    backgroundColor: Colors.PinkOrange,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  iconVerified: {
    width: 10,
    height: 10,
  },
  care: {
    ...Theme.center,
    marginTop: scale(5),
  },
  iconCare: {
    width: 16,
    height: 16,
  },
});
