import {
  FlatList,
  Image,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {memo, useEffect, useLayoutEffect, useState} from 'react';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import axios from 'axios';
import {apiCallWithHeader} from 'utils/api/apiCall';
import keyExtractor from 'utils/keyExtractor';
import moment from 'moment';
import {getCurrentUser} from 'utils/localStorage/asynStorage';
import {Colors} from 'configs';

import {ICON} from 'images/Icon';
import { useNavigation } from '@react-navigation/native';
import Loader from 'components/Loader/Loader';
import { USER_TIMELINE } from 'configs/Const';
import useCustomHeader from 'hooks/useCustomHeader';
import { UserTimeLineType } from 'type/userTimeLineType';
import Fonts from 'configs/Fonts';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { CustomText } from 'components/Text/CustomText';
import Header from 'components/Header/Header';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import { t } from 'i18next';
import { useTranslation } from 'react-i18next';

const UserTimeLine = memo(() => {
  const [activities, setActivities] = useState<UserTimeLineType[]>([]);
  const {t} = useTranslation();
  const [currentUser, setCurrentUser] = useState<{}>({});
  const {theme,toggleTheme,isDarkMode} =useTheme();
  const [isBlurred, setIsBlurred] = useState(false);
  const [loading,setLoading] = useState<boolean>(false)
  const {setOptions} = useNavigation()
  useEffect(() => {
    getAllActivities();
  }, []);
  const getAllActivities = async () => {
    try {
      setLoading(true)
      const user = await getCurrentUser();
      setCurrentUser(user.profile);
      const res = await apiCallWithHeader("user_timeline", 'POST');
      res.data.timeline.sort((a, b) => {
        const dateTimeA = moment(`${a.date} ${a.time}`, 'YYYY-MM-DD HH:mm:ss');
        const dateTimeB = moment(`${b.date} ${b.time}`, 'YYYY-MM-DD HH:mm:ss');
        return dateTimeB.diff(dateTimeA);
      });
      setActivities(res.data.timeline);
      setLoading(false)
    } catch (error) {
      setLoading(false)
    }
  };
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };          
  // useCustomHeader("Timeline");
  const renderItem = ({item, index}:{item:UserTimeLineType,index:number}) => (
    <View className="flex-row justify-between items-stretch gap-4 mr-2">
      <View className="items-center pl-2">
        <CustomText fontWeight='semibold' style={{fontSize:responsiveFontSize(2.5),color:theme.headingText}}>
          {moment(item?.date).format('DD MMM').split(' ')[0]}
        </CustomText>
        <CustomText style={{color:theme.subText}}>
          {moment(item?.date).format('DD MMM').split(' ')[1]}
        </CustomText>
      </View>
      <View
        className=" h-full items-center "
        style={{width: 40, height: '100%'}}>
        <View
          className="absolute rounded-full  "
          style={{
            height: '100%',
            borderColor: Colors.Gray,
            borderWidth: 1,
            alignSelf: 'center',
          }}
        />
        <View
          className={`h-6 w-1  absolute bg-blue-200 items-center justify-center ${
            item?.incidents?.tag.toLowerCase() === "login"
              ? '  bg-cyan-500'
              : item?.incidents?.tag.toLowerCase() ==='appointment'
              ? ' bg-orange-500'
              : item?.incidents?.tag.toLowerCase() ==='report'
              ? ' bg-blue-500'
              : item?.incidents?.tag.toLowerCase() ==='consultation'
              ? ' bg-purple-500'
              : item?.incidents?.tag.toLowerCase() ==='register'
              ? ' bg-emerald-500'
              : 'bg-slate-500'
          } `}
          style={{width:20, height:20, borderRadius: 20}}>
          <View
            style={{
              height:20,
              width:20,
              borderRadius: 20,
              justifyContent: 'center',
            }}>
            {/* <Image
              source={`${
                item?.incidents?.title.toLowerCase().includes('logged in')
                  ? ICON.login
                  : item?.incidents?.title.toLowerCase().includes('logged in')
                  ? ICON.logoutAct
                  : item?.incidents?.title.toLowerCase().includes('appointment')
                  ? ICON.appointment
                  : item?.incidents?.title.toLowerCase().includes('report')
                  ? ICON.report
                  : 'border-slate-700 '
              }`}
              resizeMode="contain"
              style={{
                height: 25,
                width: 25,
                alignSelf: 'center',
                tintColor: 'white',
              }}
            /> */}
            <View className=''  style={{
                height: 10,
                width: 10,
                alignSelf: 'center',
                backgroundColor: '#fff',
                borderRadius:60
              }}></View>
          </View>
        </View>
      </View>
      <Pressable
        className={` ml-1 flex-1 mb-3  py-4 rounded-md   px-3  border-1 ${
          item?.incidents?.tag.toLowerCase() === "login"
          ? '  border-cyan-500'
          : item?.incidents?.tag.toLowerCase() ==='appointment'
          ? ' border-orange-500'
          : item?.incidents?.tag.toLowerCase() ==='report'
          ? ' border-blue-500'
          : item?.incidents?.tag.toLowerCase() ==='consultation'
          ? ' border-purple-500'
          : item?.incidents?.tag.toLowerCase() ==='register'
          ? ' border-emerald-500'
          : 'border-slate-500'
        }`}
        style={{backgroundColor:theme.glassBackground}}
        >
        <View className=" ">
          <CustomText
            className={`  mb-2 ${
              item?.incidents?.tag.toLowerCase() === "login"
          ? '  text-cyan-500'
          : item?.incidents?.tag.toLowerCase() ==='appointment'
          ? ' text-orange-500'
          : item?.incidents?.tag.toLowerCase() ==='report'
          ? ' text-blue-500'
          : item?.incidents?.tag.toLowerCase() ==='consultation'
          ? ' text-purple-500'
          : item?.incidents?.tag.toLowerCase() ==='register'
          ? ' text-emerald-500'
          : 'text-slate-500'
            }`}
            style={{fontSize: responsiveFontSize(1.8),fontFamily:Fonts.Regular}}>
            {item?.incidents?.title}
          </CustomText>
          <View className="flex-row items-center justify-between">
          <CustomText
              className=" font-semibold text-slate-500"
              style={{fontSize: responsiveFontSize(1.4),color:theme.subText}}>
              {item.incidents.tag}
            </CustomText>
            <CustomText
              className=" font-semibold text-slate-500 "
              style={{fontSize: responsiveFontSize(1.4),color:theme.subText}}>
              {moment(item?.time, 'HH:mm:ss').format('h:mmA')}
            </CustomText>
           
            {/* <View
              style={{
                borderWidth: 1,
                borderColor: Colors.borderColor,
                paddingHorizontal: 10,
                borderRadius: 40,
                paddingVertical: 2,
              }}>
              <Text style={{fontSize: responsiveFontSize(1.2)}}>
                {item?.incidents?.title.toLowerCase().includes('appointment')
                  ? 'Booking Id ' + item?.incidents?.incident_id
                  : item?.incidents?.title.toLowerCase().includes('report')
                  ? 'Report Id ' + item?.incidents?.incident_id
                  : 'Mobile'}
              </Text>
            </View> */}
          </View>
        </View>

        <View>

      </View>
      </Pressable>
    </View>
  );
  return (
    <ImageBackground 
 source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1}
 style={{ flex: 1, paddingBottom: responsiveHeight(5) }}
 blurRadius={10}
 className=" b-4 pt-7 px-2">
    <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
          <Header title={t("screens.my_activities.header_title")} style={{marginLeft:10,marginTop:2}} tintColor={theme.headingText} titleColor={theme.headingText} borderColor={theme.headingText} />
    <View className="flex-1 mt-2 mb-4 ">

      <View className="px-3 mt-4">
        {!loading && 
        <FlatList
        onScroll={handleScroll}
          data={activities}
          keyExtractor={(item,index)=>index.toString()}
          renderItem={renderItem}
        /> }
      </View>
      
      <Loader loading={loading} />
    </View>
    </ImageBackground>
  );
});

export default UserTimeLine;

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-start',
    // marginTop: 10,
    paddingVertical:8,
  },
  avatar: {
    // elevation: 4,
    borderWidth: 2,
    marginRight: 10,
    height: responsiveWidth(12),
    width: responsiveWidth(12),
    borderRadius: responsiveWidth(10),
    borderColor: Colors.Malachite,
  },
  cardDelimeter: {
    // position: 'absolute',
    width: 60,
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
    zIndex: 1,
  },
  cardDelimeterLine: {
    position: 'absolute',
    // left:30,
    // top:0,
    left: 40,
    bottom: 0,
    // width:40,
    top: '50%',
    borderWidth: 1,
    borderColor: 'red',
    height: '100%',
    zIndex: 1,
  },
});
