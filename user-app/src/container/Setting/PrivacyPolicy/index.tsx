import {
  Dimensions,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useLayoutEffect, useState} from 'react';
import axios from 'axios';
import {useNavigation} from '@react-navigation/native';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {responsiveFontSize, responsiveHeight} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/Entypo';
import useCustomHeader from 'hooks/useCustomHeader';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { CustomText } from 'components/Text/CustomText';
import Header from 'components/Header/Header';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import { useTranslation } from 'react-i18next';
const Title = ({title}: {title: string}) => {
  return (
    <View className="">
      <Text
        className="font-semibold text-slate-800 mt-2 "
        style={{fontSize: responsiveFontSize(1.8)}}>
        {title}
      </Text>
    </View>
  );
};
const PrivacyPolicy = () => {
  const [data, setData] = useState<[]>([]);
  const {setOptions} = useNavigation();
  const {t} = useTranslation();
  const {theme,toggleTheme,isDarkMode} =useTheme();
  const [isBlurred, setIsBlurred] = useState(false);
  
const ppData1 = t('screens.privacyPolicy.ppData1', { returnObjects: true }) as string[];
  const ppData2 = t('screens.privacyPolicy.ppData2', { returnObjects: true }) as string[];
  const ppData3 = t('screens.privacyPolicy.ppData3', { returnObjects: true }) as { title: string; description: string }[];
  const ppData4 = t('screens.privacyPolicy.ppData4', { returnObjects: true }) as { title: string; description: string }[];
  const ppData5 = t('screens.privacyPolicy.ppData5', { returnObjects: true }) as { title: string }[];
  const ppData6 = t('screens.privacyPolicy.ppData6', { returnObjects: true }) as { title: string; description: string }[];
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsBlurred(offsetY > 0);
  };
  // useCustomHeader("Privacy Policy");
  return (
    <>
  <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
    <ImageBackground style={styles.container}
    source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1} blurRadius={10}>
              <Header title={t('screens.privacyPolicy.header_title')}  tintColor={theme.headingText} titleColor={theme.headingText} borderColor={theme.headingText} />
      <ScrollView showsVerticalScrollIndicator={false}>
     
        <CustomText
          className="mt-7"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 16, color:theme?.subText}}>
       {t('screens.privacyPolicy.description')}
        </CustomText>
        <CustomText style={{color:theme?.text,marginTop:10}}>{t('screens.privacyPolicy.title')}</CustomText>
        <View className="pr-4">
          {ppData1.map((item, index) => (
            <View className="flex-row items-start mt-3 w-[90%]" key={index}>
              <Icon name="dot-single" size={25} color={theme.text} />
              <CustomText
                
                style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
                {item}
              </CustomText>
            </View>
          ))}
        </View>
        <CustomText style={{color:theme?.text,marginTop:10}}> {t('screens.privacyPolicy.title2')}</CustomText>
        <View>
          {ppData2.map((item, index) => (
            <View className="flex-row items-start mt-3 pr-1 text-slate-300" key={index}>

              <CustomText style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.text}}>
                {index + 1}.
              </CustomText>
              <CustomText
                className="text-slate-500 ml-1"
                style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
                {item}
              </CustomText>
            </View>
          ))}
        </View>
        <CustomText style={{color:theme?.text,marginTop:10}}> {t('screens.privacyPolicy.title3')}</CustomText>
        <CustomText
          className="text-slate-500 mt-3"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
          {t('screens.privacyPolicy.description2')}
        </CustomText>
        <CustomText style={{color:theme?.text,marginTop:10}}>{t('screens.privacyPolicy.title5')}</CustomText>
        <CustomText
          className="text-slate-500 mt-3"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
         {t('screens.privacyPolicy.description3')}
        </CustomText>
        <View className="pr-2">
          {ppData3.map((item, index) => (
            <View className="flex-row  mt-3 pr-1" key={index}>
            
              <Icon name="dot-single" size={25} color={'black'} />
              <CustomText style={{fontSize: responsiveFontSize(1.5), lineHeight: 20 }}>
                
                <CustomText style={{color:theme?.text,fontSize: responsiveFontSize(1.5), lineHeight: 20,fontWeight:'600' }}>
                  {item.title}
                </CustomText>
                <CustomText
                 
                  style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
                  {item.description}
                  </CustomText>
              </CustomText>
            </View>
          ))}
        </View>
       <CustomText style={{color:theme?.text,marginTop:10}}>{t('screens.privacyPolicy.title6')}</CustomText>
        <CustomText
          className=" mt-3"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
          {t('screens.privacyPolicy.description6')}
        </CustomText>
        <View className="pr-2">
          {ppData4.map((item, index) => (
            <View className="flex-row flex-wrap  pr-1" key={index}>
              <Icon name="dot-single" size={25} color={'black'} />
              <CustomText style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,}}>
                
                <CustomText className="font-semibold" style={{color:theme?.text}}>
                  {item.title}
                </CustomText>
                <CustomText
                 
                  style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
                  {item.description}
                </CustomText>
              </CustomText>
            </View>
          ))}
        </View>
       <CustomText style={{color:theme?.text,marginTop:10}}>{t('screens.privacyPolicy.title7')}</CustomText>
        <CustomText
          className="text-slate-500 mt-3"
          style={{fontSize: responsiveFontSize(1.5), lineHeight:20,color:theme?.subText}}>
        {t('screens.privacyPolicy.description7')}
        </CustomText>
        <View className="pr-2">
          {ppData5.map((item, index) => (
            <View className="flex-row mt-3 pr-1" key={index}>
              <Icon name="dot-single" size={25} color={theme?.text} />
              <CustomText style={{fontSize: responsiveFontSize(1.5), lineHeight:20,color:theme?.subText}}>
                <CustomText className="font-semibold " style={{color:theme?.subText,fontSize: responsiveFontSize(1.5)}}>
                  {item.title}
                </CustomText>
              </CustomText>
            </View>
          ))}
        </View>

        <CustomText style={{color:theme?.text,marginTop:10}}>{t('screens.privacyPolicy.title8')}</CustomText>
        <CustomText
          className="text-slate-500 mt-3"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
            {t('screens.privacyPolicy.description8')}
        </CustomText>
        <View className="pr-2 ">
          {ppData6.map((item, index) => (
            <View className="flex-row mt-3 pr-1" key={index}>

              <Icon name="dot-single" size={25} color={'black'} />
              <CustomText style={{fontSize: responsiveFontSize(1.5), lineHeight: 20}}>
                
                <CustomText className="font-semibold " style={{color:theme?.text }}>
                  {item.title}
                </CustomText>
                <CustomText
                  
                  style={{fontSize: responsiveFontSize(1.5), lineHeight: 20 ,color:theme?.subText}}>
                  {item.description}
                </CustomText>
              </CustomText>
            </View>
          ))}
        </View>
       
      </ScrollView>
    </ImageBackground>
    </>
  );
};

const styles = {
  container: {
    paddingTop: responsiveHeight(6),
    paddingHorizontal: 20,
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingBottom:20,
  },
};

export default PrivacyPolicy;

// const styles = StyleSheet.create({})
