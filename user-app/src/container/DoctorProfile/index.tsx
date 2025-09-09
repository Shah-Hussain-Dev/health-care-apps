import React, {memo, useLayoutEffect} from 'react';
import {
  useNavigation,
  useFocusEffect,
  useRoute,
} from '@react-navigation/native';
import {View, StyleSheet, Animated, ScrollView, Text, ImageBackground} from 'react-native';
import {width} from 'configs/Const';
import {Colors, Routes} from 'configs';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import ProfileDoctor from 'components/DoctorProfile/ProfileDoctor';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import moment from 'moment';
import Clock from 'react-native-vector-icons/AntDesign';
import SpecIcon from 'react-native-vector-icons/FontAwesome';
import FIcon from 'react-native-vector-icons/FontAwesome5';
import { StackNavigation } from 'navigation';
import useCustomHeader from 'hooks/useCustomHeader';
import { CustomText } from 'components/Text/CustomText';

import { responsiveFontSize, responsiveHeight } from 'react-native-responsive-dimensions';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import Header from 'components/Header/Header';
import { getStatusBarHeightForAll } from 'style/Theme';
export type InfoType = {
  title: string;
  value: string;
  icon: any;
};

export default memo(() => {
  const {setOptions, navigate} = useNavigation<StackNavigation>();
  const route = useRoute();
  const [doctorProfile, setDoctorProfile] = React.useState<any>({});
  const scrollY = React.useRef(new Animated.Value(0)).current;
  const {isDarkMode,theme} = useTheme()

  useFocusEffect(
    React.useCallback(() => {
      setDoctorProfile(route.params);
    }, []),
  );

  

  return (
    <>
    <ImageBackground
       style={{flex:1,paddingTop: getStatusBarHeightForAll ? getStatusBarHeightForAll - 10 : 0,}}

       blurRadius={10}
      source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1}>
      <View style={{ flex: 1, justifyContent: 'space-between' }}>
        <ScrollView style={styles.container}>
          <CustomStatusBar isBlurred={false} isDarkMode={isDarkMode} />
          <Header style={{marginLeft:20,marginTop:0}}  title='Doctor Profile' tintColor={theme.text} titleColor={theme.text} borderColor={theme.text} />
          <ProfileDoctor doctorProfile={doctorProfile} />
          <View >
            {/* <Text className="h-[1px] bg-slate-100" /> */}
            <View className={` mx-5  px-4 rounded-2xl`}  style={{backgroundColor:theme.glassBackground}}>
              <View className='flex-row gap-x-2 items-center  my-4'>
              <SpecIcon name='user'  size={30} color={Colors.BlueCrayola} />
              <CustomText variant='normal' fontWeight='semibold' style={styles.heading} className=""> About me</CustomText>
              </View>
              <CustomText 
                variant='normal' 
                style={{
                  ...styles.subheading,
                  color: theme.subText
                }}
                className="text-md leading-7 mb-4 text-justify"
              >
                {doctorProfile?.description}
              </CustomText>
            </View>
            {/* <Text className="h-[1px] bg-slate-100 mt-2" /> */}
            <View className={` mx-5 mt-3  px-4 rounded-2xl mb-2`} style={{backgroundColor:theme.glassBackground}}>
              
            <View className='flex-row gap-x-2 items-center my-4'>
            <SpecIcon name='user-md'  size={30} color={Colors.BlueCrayola}/>
              <CustomText variant='normal' fontWeight='semibold' style={styles.heading}  className="">
                Specialization
              </CustomText>
            </View>
              <CustomText variant='normal'  style={{
                  ...styles.subheading,
                  color: theme.subText
                }} className="text-md leading-7  mb-4   text-justify ">
                {doctorProfile?.expertise}
              </CustomText>
            </View>
            
            {/* <Text className="h-[1px] bg-slate-100 mt-1" /> */}
            <View className={`mx-5 mt-3  px-4 rounded-2xl pb-4 ${theme.bgClass}`}>
            <View className='flex-row gap-x-2 items-center my-4'>
            <FIcon name='user-cog'  size={25} color={Colors.BlueCrayola}/>

            <CustomText style={styles.heading} variant='normal' fontWeight='semibold'>
             Working Hours
              </CustomText>
            </View>

            <CustomText variant='normal'  style={{
                  ...styles.subheading,
                  color: theme.subText
                }} className="text-md leading-7  mb-4   text-justify ">
            {doctorProfile?.available_time}
            </CustomText>
            </View>
          </View>
        </ScrollView>
        <View
        className={`h-20 justify-center bottom-0 absolute w-full ${theme.bgClass}`}
        style={{
          // borderTopColor: Colors.borderColor,
          borderTopEndRadius: 10,
          borderTopStartRadius: 10,
          // borderWidth: 1,
          borderColor: Colors.borderColor,
        }}>
        <ButtonLinear
          onPress={() =>
            navigate('SelectVisitTime', {
              doctor: doctorProfile,
            })
          }
           colors={[Colors.primary,Colors.BlueCrayola]}
          white
          title="Book Appointment"
          style={{borderRadius: 50, marginHorizontal: 20, elevation: 4,height:55}}
        />
        </View>
      </View>
     
     
           </ImageBackground>
    </>
  );
});

const styles = StyleSheet.create({
  container: {
    flex:1
    // backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    width: width,
    paddingHorizontal: 24,
  },
  heading:{
    fontSize: responsiveFontSize(2),
    color:Colors.BlueCrayola
  },
  subheading:{
    fontSize: responsiveFontSize(1.8),
    lineHeight:responsiveFontSize(2.5),
    marginTop:-10
  }
});
