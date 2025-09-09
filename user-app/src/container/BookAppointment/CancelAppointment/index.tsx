import {ImageBackground, StyleSheet, Text, TextInput, View, KeyboardAvoidingView, Platform} from 'react-native';
import React, {useEffect, useLayoutEffect, useState} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {apiCallWithHeader} from 'utils/api/apiCall';
import axios from 'axios';
import CrossIcon from 'react-native-vector-icons/Entypo';
import CheckIcon from 'react-native-vector-icons/AntDesign';
import {getItem} from 'utils/localStorage/asynStorage';
import {RadioButton} from 'react-native-paper';
import {Colors, Routes} from 'configs';
import Loader from 'components/Loader/Loader';
import ButtonLinear from 'elements/Buttons/ButtonLinear';
import Toast from 'react-native-toast-message';
import {
  toastContainerSuccess,
  toastMsg1,
  toastSuccess,
  toastContainerError,
  toastError,
  showNotification,
  getToastConfig,
} from 'utils/toastNotification/notifications';
import { useNavigation, useRoute } from '@react-navigation/native';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import { StackNavigation } from 'navigation';
import { BACKGROUND_IMAGE } from 'images/Image/background';
import { useTheme } from 'configs/theme/ThemeProvider';
import Header from 'components/Header/Header';
import { getStatusBarHeight } from 'react-native-iphone-x-helper';
import { CustomText } from 'components/Text/CustomText';
import KeyboardAvoidingContainer from 'components/KeyboardAvoidingContainer/KeyboardAvoidingContainer';

interface CancelReasonTypes {
  id: number;
  title: string;
  created_at: string;
  updated_at: string;
}

interface Props {
  id: string;
}

const toastConfig = getToastConfig();

const CancelAppointment = () => {
  const {params} = useRoute();
  const {navigate,setOptions} = useNavigation<StackNavigation>();
  const [checked, setChecked] = useState<string>('');
  const [reason, setReason] = useState<string>('');
  const [reasonId, setReasonId] = useState<number>();
  const {theme} = useTheme();
  const [loading, setLoading] = useState<boolean>(false);
  const [reasonList, setReasonList] = useState<CancelReasonTypes[]>([]);
  useEffect(() => {
    getAppointmentReasonList();
  }, []);

  useLayoutEffect(() => {
    setOptions({
      title: null,
      headerBackground: () => (
        <View style={{flex: 1, backgroundColor: Colors.White,elevation:5}} />
      ),
      headerLeft: () => (
        <ButtonIconHeader
          title={'Appointment Cancellation'}
          marginLeft={15}
          // tintColor={theme.text}
        />
      ),
    });
  }, [setOptions]);

  const getAppointmentReasonList = async () => {
    setLoading(true);
    try {
      const token = getItem('token');
      const res = await apiCallWithHeader(
        'booking-cancellation-reasons',
        'GET',
      );
      if (res.status.result) {
        setReasonList(res.status.data);
      }
    } catch (error) {
      // console.log('Error fetching appointmentReasonList', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReason = (item: CancelReasonTypes) => {
    setChecked(item.title);
    setReasonId(item.id);
  };

  const onCancel =async () => {
    if (!checked) {
      showNotification('error', 'Error', 'Please select a reason to cancel.');
      return
    }

   else if (checked==="Others" && !reason) {
      showNotification('error', 'Error', 'Please enter a reason to cancel.');
      return
    } else {

      try {
        const payload= {appointment_id:params?.id,reason_id:reasonId,comment:reason}
        const res = await apiCallWithHeader("patients/cancel-appointment","POST",payload);
        if(res.status.result){
          setTimeout(() =>{
            navigate('Home')
          },2500)
         
          showNotification(
            'success',
            'Success',
            'Appointment Cancelled Successfully.',
          );
        }else {
          showNotification(
            'error',
            'Error',
              res.message
          );
        }
      
      } catch (error) {
        
      }
    
    }
  };


  return (
    <View className="flex-1 ">
       <ImageBackground
      source={theme.bg_img}
      style={{ flex: 1,paddingTop:getStatusBarHeight()+10 }}
      blurRadius={10}
       >
        <Header title='Cancel Appointment' style={{marginLeft:20}} tintColor={theme.headingText} titleColor={theme.headingText} borderColor={theme.headingText} />
      <ScrollView showsVerticalScrollIndicator={false} className='px-2 pt-6 ' >
         <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'position'}
      keyboardVerticalOffset={20}>
        <View>
          <CustomText
            className="my-2 mx-4"
            style={{
              fontSize: responsiveFontSize(2),
              lineHeight: responsiveFontSize(2.5),
              color:theme.headingText
            }}>
            Please select a reason for cancellation.
          </CustomText>
          <View style={{paddingBottom:responsiveHeight(10)}}>
            {reasonList?.map((item, index) => (
              <View className="flex-row  items-center  ml-2 mb-2" key={index}>
                <RadioButton
                  color={Colors.primary}
                  uncheckedColor={theme.subText}
                  value="first"
                  status={checked === item.title ? 'checked' : 'unchecked'}
                  onPress={() => handleReason(item)}
                />
                <CustomText className="" style={{color:theme.subText}}>{item.title}</CustomText>
                <View></View>
              </View>
            ))}
            {checked === 'Others' && (
              <View>
                <View className="mx-4 mb-2 mt-4">
                  <CustomText style={{color:theme.headingText}}>Others</CustomText>
                </View>
                <View className={`mx-4  rounded-md px-2 `} style={{borderWidth:1,borderColor:theme.borderTransparent,backgroundColor:theme.glassBackground}}>
                  <TextInput
                    value={reason}
                    style={[
                      {
                        height: responsiveHeight(20),
                        textAlignVertical: 'top',
                        color:theme.headingText,
                        // borderColor: Colors.borderColor,
                        width: '100%',
                      },
                    ]}
                    multiline
                    editable
                    onChangeText={setReason}
                  />
                </View>
              </View>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
      </ScrollView>

      <View
        className={`h-20 justify-center bottom-0 absolute w-full `}
        style={{
          backgroundColor:theme.glassBackground,
          borderWidth:1,
          borderColor:theme.borderTransparent,
          borderTopEndRadius: 10,
          borderTopStartRadius: 10,
         
        }}>
        <ButtonLinear
          onPress={onCancel}
           colors={[Colors.primary,Colors.BlueCrayola]}
          white
          title="Submit"
          style={{borderRadius: 60, marginHorizontal: 20, elevation: 5}}
        />
      </View>

      <Toast  visibilityTime={2000} config={toastConfig} position="bottom" />
      <Loader loading={loading} />
      
      </ImageBackground>
    </View>
 
  );
};

export default CancelAppointment;




