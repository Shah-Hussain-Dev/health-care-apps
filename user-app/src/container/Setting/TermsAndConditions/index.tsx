import { useNavigation } from '@react-navigation/native';
import CustomStatusBar from 'components/CustomStatusBar/CustomStatusBar';
import Header from 'components/Header/Header';
import { CustomText } from 'components/Text/CustomText';
import { Colors } from 'configs';
import { useTheme } from 'configs/theme/ThemeProvider';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import React, { useState } from 'react';
import {
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  View
} from 'react-native';
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import { responsiveFontSize, responsiveHeight } from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/Entypo';
import { t } from 'i18next';
import { useTranslation } from 'react-i18next';
const Title = ({title}: {title: string}) => {
  return (
    <View className="border-b mb-2 border-b-slate-200 border-dashed">
      <CustomText
      fontWeight='semibold'
        className=" mt-2 "
        style={{fontSize: responsiveFontSize(1.8),color:Colors.Gray}}>
        {title}
      </CustomText>
    </View>
  );
};
const TermsAndConditions = () => {
  const [data, setData] = useState<[]>([]);
  const {setOptions} = useNavigation();
  const {t} = useTranslation();
  const {theme,toggleTheme,isDarkMode} =useTheme();
  const [isBlurred, setIsBlurred] = useState(false);
const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
  const offsetY = event.nativeEvent.contentOffset.y;
  setIsBlurred(offsetY > 0);
}; 
  const tncData1 = t('screens.termsAndConditionsData.tncData1', { returnObjects: true }) as string[];
const tncData2 = t('screens.termsAndConditionsData.tncData2', { returnObjects: true }) as string[];
const tncData3 = [
  {title:"Death or personal injury caused by YoloHealth negligence;"},
  {title:"Fraud or fraudulent misrepresentation on the part of YoloHealth or"},
  {title:"Matter which it would be illegal or unlawful for YoloHealth to exclude or limit, or to attempt or purport to exclude or limit, its liability."},
]
                                                      
  return (
    <>
    <CustomStatusBar isBlurred={isBlurred} isDarkMode={isDarkMode} />
    <ImageBackground style={styles.container}
    source={isDarkMode ? BACKGROUND_IMAGE.bg_full_black : BACKGROUND_IMAGE.light_b_1} blurRadius={10}>
              <Header title={t('screens.termsAndConditionsData.header_title')} tintColor={theme.headingText} titleColor={theme.headingText} borderColor={theme.headingText} style={{paddingBottom:responsiveHeight(1),paddingTop:responsiveHeight(1)}}/>
      <ScrollView showsVerticalScrollIndicator={false}>
        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,paddingTop:10}}>{t('screens.termsAndConditionsData.title')}</CustomText>
        <CustomText
          className=" mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
          {t('screens.termsAndConditionsData.desc')}
        </CustomText>
        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text}}>
          {t('screens.termsAndConditionsData.title2')}
        </CustomText>
        <CustomText
          className=" mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
          {t('screens.termsAndConditionsData.desc2')}
        </CustomText>
        <CustomText
          className=" mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
          {t('screens.termsAndConditionsData.youMustNot')}
        </CustomText>
        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}>
                  {t('screens.termsAndConditionsData.title3')}
        </CustomText>
        <View className="pr-4">
          {tncData1.map((item, index) => (
            <View className="flex-row mt-1 pr-1" key={index}>
              <Icon name="dot-single" size={25} color={'black'} />
              <CustomText
                
                style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
                {item.title}
              </CustomText>
            </View>
          ))}
        </View>
        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}> {t('screens.termsAndConditionsData.acceptableUseTitle')}</CustomText>

        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
           {t('screens.termsAndConditionsData.acceptableUse1')}
        </CustomText>
        <CustomText
          className=" mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
         {t('screens.termsAndConditionsData.acceptableUse2')}
        </CustomText>
        <CustomText
          className=" mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
         {t('screens.termsAndConditionsData.acceptableUse3')}
        </CustomText>
        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}>
          {t('screens.termsAndConditionsData.restrictedAccessTitle')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
            {t('screens.termsAndConditionsData.restrictedAccess1')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
            {t('screens.termsAndConditionsData.restrictedAccess2')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
            {t('screens.termsAndConditionsData.restrictedAccess3')}
        </CustomText>

        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}>
             {t('screens.termsAndConditionsData.userContentTitle')}
        </CustomText>

        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
             {t('screens.termsAndConditionsData.userContent1')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
           {t('screens.termsAndConditionsData.userContent2')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
          {t('screens.termsAndConditionsData.userContent3')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
          {t('screens.termsAndConditionsData.userContent4')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
           {t('screens.termsAndConditionsData.userContent5')}
        </CustomText>

        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}> {t('screens.termsAndConditionsData.noWarrantiesTitle')}</CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
         {t('screens.termsAndConditionsData.noWarranties1')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
          {t('screens.termsAndConditionsData.noWarranties2')}
        </CustomText>
      
        <View className="flex-row mt-1 pr-1">
              <Icon name="dot-single" size={25} color={theme?.text} />
              <CustomText
                className="mt-1"
                style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
                {t('screens.termsAndConditionsData.noWarrantiesBullet')}
              </CustomText>
            </View>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
         {t('screens.termsAndConditionsData.noWarranties3')}
        </CustomText>
       
        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}>
           {t('screens.termsAndConditionsData.liabilityTitle')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
              {t('screens.termsAndConditionsData.liabilityIntro')}
        </CustomText>
        <View className="pr-4">
          {tncData2.map((item, index) => (
            <View className="flex-row mt-1 pr-1" key={index}>
              <Icon name="dot-single" size={25} color={theme?.text} />
              <CustomText
                className="mt-1"
                style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
                {item.title}
              </CustomText>
            </View>
          ))}
        </View>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
      {t('screens.termsAndConditionsData.liabilityOutro')}
        </CustomText>

        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}>      {t('screens.termsAndConditionsData.exceptionsTitle')}
</CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
          {t('screens.termsAndConditionsData.exceptionsDesc')}

        </CustomText>
        <View className="pr-4">
          {tncData2.map((item, index) => (
            <View className="flex-row mt-1 pr-1" key={index}>
              <Icon name="dot-single" size={25} color={theme?.text} />
              <CustomText
                className="mt-1"
                style={{fontSize: responsiveFontSize(1.5), lineHeight: 16,color:theme?.subText}}>
                {item.title}
              </CustomText>
            </View>
          ))}
        </View>

        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}>          {t('screens.termsAndConditionsData.reasonablenessTitle')}
</CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
    {t('screens.termsAndConditionsData.reasonableness1')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
    {t('screens.termsAndConditionsData.reasonableness2')}

        </CustomText>
        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}>
              {t('screens.termsAndConditionsData.unenforceableTitle')}

        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
     {t('screens.termsAndConditionsData.unenforceableDesc')}
        </CustomText>

        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}>
          {t('screens.termsAndConditionsData.indemnityTitle')}
        </CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
            {t('screens.termsAndConditionsData.indemnityDesc')}
        </CustomText>

        <CustomText fontWeight='semibold' style={{fontSize: responsiveFontSize(1.8),color:theme?.text,marginTop:5}}> {t('screens.termsAndConditionsData.breachTitle')}</CustomText>
        <CustomText
          className="mt-1"
          style={{fontSize: responsiveFontSize(1.5), lineHeight: 20,color:theme?.subText}}>
{t('screens.termsAndConditionsData.breachDesc')}
        </CustomText>

      </ScrollView>
    </ImageBackground>
    </>
  );
};

// const { width , height } = Dimensions.get('window');

const styles = {
  container: {
    paddingTop:responsiveHeight(5),
    paddingHorizontal: 20,
    flex: 1,
    // backgroundColor: '#FFFFFF',
    paddingBottom: responsiveHeight(5) ,
  },
};

export default TermsAndConditions;

// const styles = StyleSheet.create({})
