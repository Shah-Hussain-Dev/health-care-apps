import { View, Text, ScrollView, TouchableOpacity, Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import ContactDoctorItem from 'components/ContactDoctorItem'
import MiniLoader from 'components/Loader/MiniLoader'
import { Colors, Routes } from 'configs'
import Fonts from 'configs/Fonts'
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'
import { DOCTOR_LIST, Kiosk_Id } from 'configs/Const'
import axios from 'axios'
import { StackNavigation } from 'navigation'
import { CustomText } from 'components/Text/CustomText'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useTheme } from 'configs/theme/ThemeProvider'



const DoctorList = () => {
    const [miniLoader, setMiniLoader] = useState(false);
    const [doctors, setDoctors] = useState([]);
    const {navigate }  = useNavigation<StackNavigation>();
    const [doctorsCount, setDoctorsCount] = useState('');
    const {theme} = useTheme();
    const getDoctorList = async () => {
        setMiniLoader(true);
        try {
          const response = await axios.post(DOCTOR_LIST,{kiosk_id: Kiosk_Id});
          const homeDoctors = response.data.data.doctors?.slice(0, 4);
          // setDoctors(response.data.data.doctors);
          setDoctorsCount(response?.data?.data?.doctors?.length);
          setDoctors(homeDoctors);
          setMiniLoader(false);
        } catch (error) {
          setMiniLoader(false);
        }
      };
      useEffect(()=>{
        getDoctorList();
      },[])

      if(!doctorsCount){
        return <View/>
      }
  return (
    <View className='mt-4 mb-8'>
    <View className="flex-row  mx-4 justify-between items-center ">
        <View className="flex-row gap-2 items-center  ">
          <CustomText
            fontWeight='semibold'

            style={{
              
              fontSize: responsiveFontSize(2),
              color:theme.headingText
            }}>
           Top Specialist Doctors
          </CustomText>
        </View>

        <Pressable   onPress={() => navigate('OnlineConsult')} className='flex-row items-center gap-1'>
          <CustomText  style={{color:Colors.BlueCrayola,fontSize:responsiveFontSize(1.5),lineHeight:responsiveFontSize(2)}}>
            See All
          </CustomText>
          <Ionicons name='chevron-forward-circle' color={Colors.BlueCrayola} size={responsiveFontSize(2.5)}/>
        </Pressable>
      </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              justifyContent: 'center',
              alignItems: 'center',
              height: 150,
            }}
            >
            {miniLoader ? (
              <View className="  flex-1  items-center self-center" style={{width:responsiveWidth(100)}}>
                <MiniLoader />
              </View>
            ) : (
              doctors.map((item, index) => (
                <TouchableOpacity key={index} className=" mx-2"  >
                  <ContactDoctorItem
                    key={index}
                    // style={styles.item}
                    verified={true}
                    {...item}
                  />
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
    </View>
  )
}

export default DoctorList