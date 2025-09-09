import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import { Colors, Routes } from 'configs';
import { useNavigation } from '@react-navigation/native';
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import Fonts from 'configs/Fonts';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { TrashIcon } from 'react-native-heroicons/solid';
import axios from 'axios';
import { getItem, getUserToken, removeCurrentUser, removeItem } from 'utils/localStorage/asynStorage';
import { useDispatch } from 'react-redux';
import navigation, { StackNavigation } from 'navigation';
import { setEmailAddress, setMobileNumber } from 'redux/reducers/registrationSlice';
import { DELETE_USER_ACCOUNT } from 'configs/Const';
import { getToastConfig, showNotification } from 'utils/toastNotification/notifications';
import Toast from 'react-native-toast-message';


const DeleteAccount = () => {
    const dispatch = useDispatch(); 
    const navigation= useNavigation<StackNavigation>();
    const {setOptions,navigate}  = navigation
    useEffect(() => {
        setOptions({
          title: null,
          headerBackground: () => <View style={{ flex: 1,borderBottomWidth:0.5,borderBottomColor:Colors.borderColor, backgroundColor:Colors.White }} />,
          headerLeft: () => <ButtonIconHeader title={'Delete Account'} 
          marginLeft={15}
          borderColor={Colors.Dark} />,
        });
      }, [setOptions]);

      const points = [
        {
            title:"Erase your appointments data."
        },
        {
            title:"Delete you Health Interest Data."
        },
        {
            title:"Remove youe saved health reports data."
        },
        {
            title:"Delete your saved prescriptions."
        },
        {
            title:"Remove your family members data."
        }
      ]

      const toastConfig = getToastConfig()
      const Logout = async () => {
      try {
        await removeItem('token');
        dispatch(setEmailAddress(""));
        dispatch(setMobileNumber(""));
        // await removeItem('onboarded');
        await removeCurrentUser();
        navigate('Login');
        navigation.reset({
          index: 0,
          routes: [{name: Routes.Login}],
        });
      } catch (error) {
      }
      };
      const handleClickDelete = ()=>{
        Alert.alert(
            'Are you Sure?',
            'Are you sure want to delete your account?',
            [
              {text: 'Cancel', onPress: () => null, style: 'cancel'},
              {text: 'Yes', onPress: deleteUserAccount},
            ],
          );
      }

      const deleteUserAccount =async ()=>{
        try {
            const token = await getUserToken();
            const response  = await axios.post(DELETE_USER_ACCOUNT,null,{
                headers:{
                  Authorization:`Bearer ${token}`
                }
            })
            const result  = response.data
            if(result?.status){
                    showNotification("success","Success","Your account has been deleted.");
                    setTimeout(()=>{
                        Logout();
                    },3000)
            }else{
                showNotification("error","Error",result?.status?.message);
            }
           
        } catch (error) {
            // console.log("Error deleting", error);
        }
      }

  return (
    <View className='flex-1 bg-white px-4'>
      <View className='mt-5'>
        <Text className='text-slate-600 text-justify' style={styles.title}>Deleting an account is a <Text className='text-slate-900 font-semibold'>permanent action and can not be reversed.</Text> In case you want to use YoloHealth service again, you will need to create a new account which will have no previous data. </Text>
      </View>
      <View className='my-4 '>
        <Text className='text-red-500 mb-4 ' style={styles.secondTitle}>Delete your account will:</Text>
        {points && points?.map((item,index)=>(
            <View key={index} className='mb-4'>
               <Text style={styles.points}> ● {item.title}</Text>
            </View>
        ))}
      </View>
            <View className="mb-2 absolute bottom-0  " style={{width:responsiveWidth(100)}}>
                  <TouchableOpacity  onPress={handleClickDelete} className=" bg-red-500 px-3 gap-x-2 items-center py-3 mx-auto self-center   rounded-full flex-row justify-center " style={{width:responsiveWidth(90)}}>
                    <Text
                      className="text-white "
                      style={{lineHeight:responsiveFontSize(2.8),fontSize: responsiveFontSize(1.8)}}>
                      Delete account
                    </Text>
                    <TrashIcon color={Colors.White} size={20} />
                  </TouchableOpacity>
                </View>
                <Toast config={toastConfig} position='bottom'/>
    </View>
  )
}

export default DeleteAccount

const styles = StyleSheet.create({
    title:{
        fontSize:responsiveFontSize(1.8),
        fontFamily:Fonts.Regular,
        lineHeight:responsiveFontSize(2.5),
    },
    secondTitle:{
        fontSize:responsiveFontSize(1.8),
        fontFamily:Fonts.SemiBold,
        lineHeight:responsiveFontSize(2.5),
    },
    points:{
        fontSize:responsiveFontSize(1.5),
        fontFamily:Fonts.Regular,
        lineHeight:responsiveFontSize(2.5),
        color:Colors.Dark
    }
})