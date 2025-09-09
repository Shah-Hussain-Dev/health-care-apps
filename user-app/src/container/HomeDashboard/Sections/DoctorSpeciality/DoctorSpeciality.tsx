import {Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import React, {memo, useEffect, useState} from 'react'
import axios from 'axios';
import {DOCTOR_SPECIALITY} from 'configs/Const';
import MiniLoader from 'components/Loader/MiniLoader';
import {Colors, Routes} from 'configs';
import Fonts from 'configs/Fonts';
import {responsiveFontSize, responsiveHeight} from 'react-native-responsive-dimensions';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from "navigation";
import { DoctorSpecialityType } from './types';

const DoctorSpeciality:React.FC = () => {
  const [miniLoader, setMiniLoader] = useState<boolean>(false);
  const [doctorSpeciality, setDoctorSpeciality] = useState<DoctorSpecialityType[]>([]);
  const {navigate} =  useNavigation<StackNavigation>();
   const getDoctorSpeciality = async () => {
    
    setMiniLoader(true);
    try {
      const responseDoctorSpecialist = await axios.get(DOCTOR_SPECIALITY);
      const limitData = responseDoctorSpecialist?.data?.data.slice(0, 6);
      setDoctorSpeciality(limitData);
  
    } catch (error) {
   
      // @ts-ignore
        if (error.response && error.response.status === 401) {
        // @ts-ignore
            console.error('Unauthorized access doctor category  fetching:', error.response.data);
        // Handle unauthorized access error
      } else {
        // @ts-ignore
            console.error('Error doctor category  fetching:', error.message);
        // Handle other errors
      }
      
    }finally{
      setMiniLoader(false);
    }
  };

  useEffect(()=>{
    getDoctorSpeciality();
  },[])

  if(!doctorSpeciality || doctorSpeciality?.length === 0){
    return null
  }

  return (
    <View className='pt-4'>
    {miniLoader ? (
          <View className=" mx-3 flex-1 justify-center items-center self-center w-full ">
            <MiniLoader />
          </View>
        ):(<>
      <View className="flex-row  justify-between items-center mx-4  ">
        <View className="flex-row gap-2 items-center mb-2 ">
          <Text
            className="text-lg text-slate-700"
            style={{
              fontFamily: Fonts.SemiBold,
              fontSize: responsiveFontSize(2),
            }}>
            Doctor Speciality
          </Text>
        </View>
        <TouchableOpacity
          onPress={() =>
            navigate("HealthATMTestCategoryList", {
              data: doctorSpeciality,
              type: 'doctor_speciality',
            })
          }>
          <Text
            className="text-blue-400"
            style={{fontFamily: Fonts.Regular}}>
            See All
          </Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          justifyContent: 'center',
          alignItems: 'center',
          width: miniLoader ? '100%' : 'auto',
        }}>
          {doctorSpeciality &&
            doctorSpeciality.map((item, index) => (
              <TouchableOpacity key={index} className="mt-2">
                <View style={{height:responsiveHeight(10),width:responsiveHeight(10),borderRadius:responsiveHeight(5)}} className=" mx-3  mb-2  justify-center bg-blue-50 items-center rounded-full">
                  <Image
                    source={{uri: item?.icon_url}}
                    
                    style={{tintColor: Colors.BlueCrayola,height:responsiveHeight(6),width:responsiveHeight(6)}}
                  />
                </View>
                <Text
                  className="text-center mb-4  text-slate-700"
                  style={{
                    fontSize: responsiveFontSize(1.4),
                  }}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))
          }
      
      </ScrollView>
        </>)
    }
    </View>
  )
}

export default memo(DoctorSpeciality)

