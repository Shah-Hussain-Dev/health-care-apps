import {Colors} from 'configs';
import React, {memo, useState} from 'react';
import {
  Image,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ChevronRightIcon} from 'react-native-heroicons/solid';
import useCustomHeader from 'hooks/useCustomHeader';
import {StackNavigation} from 'navigation';
import {Pressable} from 'react-native';
import Header from 'components/Header/Header';
import {getStatusBarHeight} from 'react-native-iphone-x-helper';
import {ThemeProvider, useTheme} from 'configs/theme/ThemeProvider';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import {getStatusBarHeightForAll} from 'style/Theme';

import {BACKGROUND_IMAGE} from 'images/Image/background';
import {CustomText} from 'components/Text/CustomText';
import { useTranslation } from 'react-i18next';
import { MEDICAL_SERVICES } from 'configs/Const';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

type Props = {
  title: string;
  icon_url: string;
};

const CategoryListData = ({item}: any) => {
  const {navigate} = useNavigation();
  const {theme, isDarkMode} = useTheme();
  return (
    <View
      className={` mb-4   mx-auto rounded-md `}
      style={{width: responsiveWidth(29), elevation: 4,backgroundColor:theme.glassBackground,borderWidth:1,borderColor:theme.borderTransparent}}>
      <TouchableOpacity className="mt-3  ">
        <View className="h-[70px] w-[70px] mx-auto  mb-2 bg-blue-200 justify-center items-center rounded-full">
          <Image
            source={{uri: item.icon_url}}
            className={'h-10 w-10'}
            resizeMode="contain"
            style={item?.title && {tintColor: Colors.primary}}
          />
        </View>
        <Text
          className="text-center mb-4  text-slate-700 font-bold"
          style={{fontSize: responsiveFontSize(1.5)}}>
          {item?.title}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
const HealthATMServicesList = ({item}) => {
  const {navigate} = useNavigation<StackNavigation>();
  // console.log("item",item.parameter)

  const {theme, isDarkMode} = useTheme();
  return (
    <>
      <View
        className={`justify-between py-3 flex-row items-center  rounded-lg  mb-3 `}
        style={{borderWidth: 1, borderColor: theme.borderTransparent,backgroundColor:theme.glassBackground}}>
        <Pressable
          className="flex-row items-center gap-3 py-3 pl-4 flex-1"
          onPress={() => {
            if (item?.parameter?.length !== 0) {
              navigate('MedicalServiceDetails', {item});
            }
          }}>
          <View>
            <Image
              source={{uri: item?.icon_url}}
              style={{height: responsiveWidth(18), width: responsiveWidth(18)}}
              resizeMode="contain"
            />
          </View>
          <View className="flex-1 pl-3 ">
            <CustomText
              fontWeight="semibold"
              style={{
                fontSize: responsiveFontSize(1.8),
                color: theme.headingText,
              }}>
              {item.name}
            </CustomText>
            <CustomText
              fontWeight="semibold"
              style={{
                fontSize: responsiveFontSize(1.3),
                color: theme.subText,
                marginRight: 15,
              }}>
              {item.description}
            </CustomText>
          </View>
        </Pressable>
        {item?.parameter?.length > 0 ? (
          <ChevronRightIcon
            size={20}
            color={'grey'}
            style={{marginRight: 5}}
            onPress={() => navigate('MedicalServiceDetails', {item})}
          />
        ) : null}
      </View>
    </>
  );
};
const fetchMedicalServices = async () => {
  const res = await axios.get(MEDICAL_SERVICES);
  return res.data.data;
};
interface MedicalService {
  id: number;
  name: string;
  icon_url: string;
  // Add other properties as needed
}
const HealthATMTestCategoryList = memo(() => {
  const {params} = useRoute();
  const {t } = useTranslation()
  const {setOptions} = useNavigation();
  const {theme, isDarkMode} = useTheme();
  const [isBlurred, setIsBlurred] = useState(false);
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  const { data: medicalServices = [], isLoading } = useQuery<MedicalService>({
    queryKey: ['medicalServices'],
    queryFn: fetchMedicalServices,
  });
  
  return (
    <ScrollView
      horizontal={params?.type == 'medical_services' ? false : true}
      showsVerticalScrollIndicator={false}
      onScroll={handleScroll}
      contentContainerStyle={{
        width: '100%',
      }}>
      <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />

      <ImageBackground
        source={
          isDarkMode
            ? BACKGROUND_IMAGE.bg_full_black
            : BACKGROUND_IMAGE.light_b_1
        }
        style={{flex: 1, paddingBottom: responsiveHeight(5),paddingTop:responsiveHeight(6)}}
        className="px-4 b-4  "
        blurRadius={10}>
        <Header
          tintColor={theme.headingText}
          borderColor={theme.headingText}
          titleColor={theme.headingText}
          title={
            params?.type === 'medical_services'
              ? 'Health ATM Services'
              : ' Top Specialties'
          }
        />
        {params?.type == 'medical_services' ? (
          <View className="mx-1 mt-6">
              {
                isLoading ? <Text style={{color:theme.subText}}>{t('common.loading')}...</Text> : medicalServices?.map((item: any, index: number) => (
              <HealthATMServicesList item={item} key={index} />
            ))
              }
           
          </View>
        ) : (
          <>
            <View className="flex-wrap flex-row mt-2 ">
            
              {params?.data?.map((item: any, index: number) => (
                <CategoryListData item={item} key={index} />
              ))}
            </View>
          </>
        )}
      </ImageBackground>
    </ScrollView>
  );
});

export default HealthATMTestCategoryList;
