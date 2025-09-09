import { Image, ImageBackground, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useEffect, useState } from 'react'
import { MEDICAL_SERVICES, smoothShadow } from 'configs/Const';
import axios from 'axios';
import MiniLoader from 'components/Loader/MiniLoader';
import { Colors, Routes } from 'configs';
import Fonts from 'configs/Fonts';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
import { StackNavigation } from 'navigation';
import LinearGradient from 'react-native-linear-gradient';
import useLoadTheme from 'hooks/useLoadTheme';
import { IMAGE } from 'images/Image';
import { CustomText } from 'components/Text/CustomText';
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useTheme } from 'configs/theme/ThemeProvider';
import FastImage from 'react-native-fast-image';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';


type Props = {}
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
const ATMServices = (props: Props) => {
  const [miniLoader, setMiniLoader] = useState(false);
  // const [medicalServices, setMedicalServices] = useState([]);
 const {t} = useTranslation()
  // const [medicalServicesHome, setMedicalServicesHome] = useState([]);
  const {navigate} =  useNavigation<StackNavigation>();
  const {theme} = useTheme();
  const { data: medicalServices = [], isLoading } = useQuery<MedicalService>({
    queryKey: ['medicalServices'],
    queryFn: fetchMedicalServices,
  });

  const medicalServicesHome = medicalServices?.slice(0, 4);

  return (
    <>
       <View className="flex-row  justify-between items-center  mx-4 pb-4 " style={{marginTop:responsiveHeight(3)}}>
       <View className="flex-row gap-2 items-center px-3 ">
          <CustomText
            fontWeight='semibold'
            
            style={{
              fontSize: responsiveFontSize(2),
              color:theme.headingText,
             

            }}>
         {t('sections.atm_services')}
          </CustomText>
        </View>
           
            <Pressable onPress={() =>
                navigate('HealthATMTestCategoryList', {
                  data: medicalServices,
                  type: 'medical_services',
                })
              } className='flex-row items-center gap-1'>
          <CustomText  style={{color:Colors.primary,fontSize:responsiveFontSize(1.5),lineHeight:responsiveFontSize(2)}}>
            {t('common.see_all')}
          </CustomText>
          <Ionicons name='chevron-forward-circle' color={Colors.primary} size={responsiveFontSize(2.5)}/>
        </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: miniLoader ? '100%' : 'auto',
              flexDirection: 'row', // Arrange items horizontally
              alignItems: 'stretch', // Stretch items vertically to match height
              
            }}
            className="">
            {miniLoader ? (
              <View className=" mx-3 flex-1 justify-center items-center self-center w-full ">
                <MiniLoader />
              </View>
            ) : (
              medicalServicesHome?.map((item, index) => (
                <TouchableOpacity  key={index}
                    
                    className={`mt-2 py-5 items-center mx-2  px-4  justify-center rounded-lg `} style={{width:responsiveWidth(40),height:responsiveHeight(20),backgroundColor:theme.glassBackground,borderWidth:1,borderColor:theme.borderTransparent}}>
                    <FastImage
                      source={{uri: item?.icon_url}}
                      style={{height: 80, width: 80,marginBottom:10}}
                     resizeMode={FastImage.resizeMode.contain}
                    />
                    <CustomText
                      className=" mt-2 text-center"
                      fontWeight='semibold'
                      style={{
                        fontSize: responsiveFontSize(1.3),
                        color:theme.text
                      }}>
                      {item?.name}
                    </CustomText>
                   
                  </TouchableOpacity>
              ))
            )}
          </ScrollView>
    </>
  )
}

export default memo(ATMServices)
